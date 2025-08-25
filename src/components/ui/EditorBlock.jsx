// src/components/EditorBlock.jsx
import React, { useEffect, useRef, useState, useCallback } from 'react';
import EditorJS from '@editorjs/editorjs';
import Header from '@editorjs/header';
import List from '@editorjs/list';
import ImageTool from '@editorjs/image';
import Table from '@editorjs/table';

import useEditorDb from '@/hooks/useEditorDb';

const EditorBlock = ({ articleSlug = 'default-article-slug' }) => {
  const editorHolderRef = useRef(null);
  const editorInstanceRef = useRef(null);
  const isMounted = useRef(false);

  // Estado local para un indicador de "Guardando..."
  const [isSaving, setIsSaving] = useState(false);

  // Usamos un estado local para el contenido inicial del editor.
  // Esto es crucial para que `EditorJS` solo se inicialice una vez con los datos cargados.
  const [initialEditorData, setInitialEditorData] = useState(null);

  // Usamos el custom hook, pero le pasamos `initialEditorData` una vez que esté cargado.
  // Y pasamos `editorInstanceRef` para el guardado forzado antes de exportar.
  const {
    content: dbContent, // Renombramos 'content' del hook a 'dbContent' para evitar conflictos
    loading,
    error,
    saveEditorContent: debouncedSaveToDb, // Renombramos para claridad, este es el debounced
    exportSql,
  } = useEditorDb(articleSlug, null, editorInstanceRef);

  // Este useEffect se encarga de cargar los datos de la DB y actualizar initialEditorData
  useEffect(() => {
    if (!loading && !error && dbContent && !initialEditorData) {
      setInitialEditorData(dbContent);
    }
  }, [loading, error, dbContent, initialEditorData]); // Depende de dbContent cargado

  // Este useEffect es para la inicialización de Editor.js
  useEffect(() => {
    isMounted.current = true;

    const initEditor = async () => {
      // SOLO inicializa si no está cargando, no hay error, tenemos datos iniciales
      // Y si la instancia del editor no existe todavía
      if (!loading && !error && initialEditorData && !editorInstanceRef.current && editorHolderRef.current) {
        const editor = new EditorJS({
          holder: editorHolderRef.current,
          data: initialEditorData, // Usa los datos cargados solo para la inicialización
          tools: {
            header: {
              class: Header,
              inlineToolbar: true,
              config: {
                placeholder: 'Introduce un encabezado',
                levels: [2, 3, 4],
                defaultLevel: 2,
              },
            },
            list: {
              class: List,
              inlineToolbar: true,
              config: {
                defaultStyle: 'unordered',
              },
            },
            // Lógica del ImageTool con la solución de Base64
            image: {
              class: ImageTool,
              config: {
                uploader: {
                  uploadByFile(file) {
                    return new Promise((resolve) => {
                      const reader = new FileReader();
                      reader.onload = (e) => {
                        const base64Data = e.target.result;
                        resolve({
                          success: 1,
                          file: {
                            url: base64Data, // La URL ahora es la cadena Base64
                          },
                        });
                      };
                      reader.readAsDataURL(file); // Leer el archivo como una URL de datos (Base64)
                    });
                  },
                },
                // Nota: con Base64, no necesitamos una función `fetch`
                // porque la imagen se renderiza directamente desde la URL de datos.
              },
            },
            table: {
              class: Table,
              inlineToolbar: true,
              config: {
                rows: 2,
                cols: 3,
              },
            },
          },
          placeholder: 'Escribe tu texto aquí...',
          onReady: () => {
            console.log('Editor.js está listo para funcionar!');
          },
          onChange: async () => {
            if (editorInstanceRef.current && isMounted.current) {
              try {
                const outputData = await editorInstanceRef.current.save();
                debouncedSaveToDb(outputData); // Usa el guardado debounced para auto-guardado
                // Puedes usar un estado `isSaving` aquí si el hook lo devuelve
                // setIsSaving(true);
              } catch (err) {
                console.error('Error al guardar automáticamente:', err);
              }
            }
          },
        });

        editorInstanceRef.current = editor;
      }
    };

    // Solo intentamos inicializar el editor si initialEditorData ya está disponible.
    if (initialEditorData) {
        initEditor();
    }

    return () => {
      isMounted.current = false;
      if (editorInstanceRef.current && typeof editorInstanceRef.current.destroy === 'function') {
        editorInstanceRef.current.destroy();
        editorInstanceRef.current = null;
      }
    };
  }, [loading, error, initialEditorData, debouncedSaveToDb]);

  // Función para el botón de "Guardar" manual
  const handleManualSave = useCallback(async () => {
    if (editorInstanceRef.current) {
      setIsSaving(true);
      try {
        const outputData = await editorInstanceRef.current.save();
        await debouncedSaveToDb(outputData); // Usa la función de guardado
        console.log('Guardado manual completado.');
      } catch (err) {
        console.error('Error durante el guardado manual:', err);
      } finally {
        setIsSaving(false); // Resetea el estado de guardado
      }
    }
  }, [debouncedSaveToDb]);

  if (loading || !initialEditorData) { // Espera a que initialEditorData se cargue
    return <div className="p-4 text-center">Cargando editor...</div>;
  }

  if (error) {
    return <div className="p-4 text-red-500 text-center">Error al cargar el editor: {error.message}</div>;
  }

  return (
    <div className="prose prose-stone max-w-none w-full mx-auto border border-gray-200 rounded-lg p-4">
      <div ref={editorHolderRef} className="min-h-[300px] border border-gray-300 rounded p-2" />
      <div className="flex justify-end gap-2 mt-4">
        <button
          onClick={handleManualSave}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={isSaving}
        >
          {isSaving ? 'Guardando...' : 'Guardar Manualmente'}
        </button>
        <button
          onClick={exportSql}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          Exportar DB a SQL
        </button>
      </div>
      <p className="mt-2 text-sm text-gray-600">
        El contenido se guarda automáticamente en tu navegador (cada 1.5s de inactividad).
        El archivo SQL se descarga a tu dispositivo; **no se guarda en el servidor**.
      </p>
    </div>
  );
};

export default EditorBlock;