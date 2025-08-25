// src/hooks/useEditorDb.js
import { useState, useEffect, useRef, useCallback } from 'react';
import {
  initializeDatabase,
  addArticle,
  getArticleBySlug,
  addCountry,
  getCountries,
  addSection,
  getSectionsByCountry,
  updateArticle,
  exportDatabaseAsSql
} from '../database/db';

const debounce = (func, delay) => {
  let timeout;
  return function(...args) {
    const context = this;
    clearTimeout(timeout);
    return new Promise(resolve => { // Devolvemos una promesa
      timeout = setTimeout(async () => {
        await func.apply(context, args);
        resolve(); // Resolvemos la promesa cuando la función original termina
      }, delay);
    });
  };
};

/**
 * Custom hook para interactuar con la base de datos SQLite para el contenido de Editor.js.
 * @param {string} articleSlug - El slug del artículo que se va a cargar/guardar.
 * @param {object | null} [initialContent=null] - Contenido inicial por defecto si no se encuentra en DB.
 * @param {React.MutableRefObject<EditorJS>} editorInstanceRef - Ref a la instancia de EditorJS.
 * @returns {{
 * content: object | null, // Puede ser null inicialmente
 * loading: boolean,
 * error: Error | null,
 * saveEditorContent: (data: object) => Promise<void>,
 * exportSql: () => Promise<void>
 * }}
 */
const useEditorDb = (articleSlug, initialContent = null, editorInstanceRef) => {
  const [content, setContent] = useState(initialContent);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const dbInitialized = useRef(false);
  const currentArticleId = useRef(null);

  // Función para guardar el contenido del editor (INSERT o UPDATE)
  const saveEditorContent = useCallback(async (editorData) => {
    if (!articleSlug) {
      console.warn('No se puede guardar el artículo: articleSlug no proporcionado.');
      return;
    }
    try {
      let countryId;
      let sectionId;

      const countries = await getCountries();
      let demoCountry = countries.find(c => c.name === 'Demo Country');
      if (!demoCountry) {
        await addCountry('Demo Country');
        demoCountry = (await getCountries()).find(c => c.name === 'Demo Country');
      }
      countryId = demoCountry?.id;
      if (!countryId) throw new Error('Could not find or create Demo Country ID.');

      const sections = await getSectionsByCountry(countryId);
      let demoSection = sections.find(s => s.slug === 'demo-section-slug');
      if (!demoSection) {
        await addSection(countryId, 'Demo Section', 'demo-section-slug');
        demoSection = (await getSectionsByCountry(countryId)).find(s => s.slug === 'demo-section-slug');
      }
      sectionId = demoSection?.id;
      if (!sectionId) throw new Error('Could not find or create Demo Section ID.');

      const articleTitle = editorData.blocks.find(block => block.type === 'header')?.data?.text || `Artículo de ${articleSlug}`;

      if (currentArticleId.current) {
        await updateArticle(currentArticleId.current, articleTitle, articleSlug, editorData);
        console.log(`Artículo '${articleTitle}' (${articleSlug}) actualizado.`);
      } else {
        await addArticle(sectionId, articleTitle, articleSlug, editorData);
        const addedArticle = await getArticleBySlug(articleSlug);
        if (addedArticle) {
            currentArticleId.current = addedArticle.id;
            console.log(`Artículo '${articleTitle}' (${articleSlug}) añadido con ID: ${currentArticleId.current}.`);
        }
      }

      setContent(editorData);
    } catch (err) {
      console.error('Error al guardar el contenido del editor:', err);
      setError(err);
      throw err; // Re-lanza el error para que quien llama pueda manejarlo
    }
  }, [articleSlug]);

  const debouncedSaveEditorContent = useCallback(debounce(saveEditorContent, 1500), [saveEditorContent]);

  const exportSql = useCallback(async () => {
    try {
      // Forzar un guardado inmediato del editor antes de exportar
      if (editorInstanceRef && editorInstanceRef.current) {
          const currentEditorData = await editorInstanceRef.current.save();
          // Llama a saveEditorContent directamente (sin debounce) para forzar el guardado
          await saveEditorContent(currentEditorData);
          console.log('Contenido del editor guardado antes de exportar SQL.');
      }
      await exportDatabaseAsSql();
    } catch (err) {
      console.error('Error al exportar la DB como SQL:', err);
      setError(err);
    }
  }, [saveEditorContent, editorInstanceRef]);

  useEffect(() => {
    const loadContent = async () => {
      if (dbInitialized.current) return;

      setLoading(true);
      setError(null);
      try {
        await initializeDatabase();
        dbInitialized.current = true;

        if (articleSlug) {
          const storedArticle = await getArticleBySlug(articleSlug);
          if (storedArticle) {
            // Si el artículo existe, lo usa como contenido.
            // Si no existe, initialContent se usará después.
            // Para el hook, establecer el `content` cargado de la DB.
            // El `EditorBlock` lo leerá como `dbContent`.
            setContent(storedArticle.content);
            currentArticleId.current = storedArticle.id;
            console.log(`Contenido cargado para ${articleSlug}, ID: ${currentArticleId.current}`);
          } else {
            // Si no se encuentra en DB, usa el initialContent (puede ser el predeterminado del EditorBlock)
            setContent(initialContent || { // Asegura un objeto vacío si initialContent es null
              time: new Date().getTime(),
              blocks: [],
              version: '2.29.0',
            });
            console.log(`No se encontró contenido para ${articleSlug}, usando inicial.`);
            currentArticleId.current = null;
          }
        } else {
          setContent(initialContent || {
            time: new Date().getTime(),
            blocks: [],
            version: '2.29.0',
          });
          currentArticleId.current = null;
          console.log('No articleSlug proporcionado, usando contenido inicial.');
        }

      } catch (err) {
        console.error('Error al inicializar la DB o cargar contenido:', err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    loadContent();

  }, [articleSlug, initialContent]); // Se ejecuta solo al montar o si cambia el slug/contenido inicial

  return {
    content, // Ahora `content` en el hook es el estado que el editor usará para inicializarse
    loading,
    error,
    saveEditorContent: debouncedSaveEditorContent, // Exportamos la versión debounced para onChange
    exportSql,
  };
};

export default useEditorDb;