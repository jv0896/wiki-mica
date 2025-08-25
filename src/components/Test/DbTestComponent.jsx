// src/components/DbTestComponent.jsx
import React, { useEffect, useState } from 'react';
import {
  initializeDatabase,
  addCountry,
  getCountries,
  addSection,
  getSectionsByCountry,
  addArticle,
  getArticleBySlug,
  getArticlesBySection,
  closeDatabase // Opcional para cerrar si no se usa más
} from '../../database/db'; // Asegúrate de que la ruta sea correcta

const DbTestComponent = () => {
  const [log, setLog] = useState([]);
  const addLog = (message) => setLog(prev => [...prev, message]);

  useEffect(() => {
    const runTests = async () => {
      addLog('--- Iniciando pruebas de DB ---');
      try {
        await initializeDatabase();
        addLog('Base de datos inicializada correctamente.');

        // --- Prueba: Añadir y obtener un país ---
        addLog('Añadiendo país "Venezuela"...');
        await addCountry('Venezuela');
        const countries = await getCountries();
        addLog(`Países encontrados: ${JSON.stringify(countries)}`);
        const venezuelaId = countries.find(c => c.name === 'Venezuela')?.id;
        if (!venezuelaId) {
          addLog('ERROR: No se encontró Venezuela. Abortando pruebas.');
          return;
        }
        addLog(`ID de Venezuela: ${venezuelaId}`);

        // --- Prueba: Añadir y obtener una sección ---
        addLog('Añadiendo sección "Medios de Pago" para Venezuela...');
        await addSection(venezuelaId, 'Medios de Pago', 'medios-de-pago-vz');
        const sections = await getSectionsByCountry(venezuelaId);
        addLog(`Secciones de Venezuela: ${JSON.stringify(sections)}`);
        const mediosDePagoId = sections.find(s => s.slug === 'medios-de-pago-vz')?.id;
        if (!mediosDePagoId) {
          addLog('ERROR: No se encontró la sección "Medios de Pago". Abortando pruebas.');
          return;
        }
        addLog(`ID de "Medios de Pago": ${mediosDePagoId}`);

        // --- Prueba: Añadir y obtener un artículo con contenido de Editor.js simulado ---
        addLog('Añadiendo artículo "Pago Móvil" para "Medios de Pago"...');
        const editorContent = {
          time: new Date().getTime(),
          blocks: [
            {
              type: 'header',
              data: {
                text: 'Pago Móvil Interbancario',
                level: 2,
              },
            },
            {
              type: 'paragraph',
              data: {
                text: 'El Pago Móvil es un sistema de pagos electrónicos instantáneos en Venezuela.',
              },
            },
            {
                type: 'list',
                data: {
                    style: 'unordered',
                    items: ['Rápido', 'Fácil de usar', 'Disponible 24/7']
                }
            }
          ],
          version: '2.29.0',
        };
        await addArticle(mediosDePagoId, 'Pago Móvil', 'pago-movil-vz', editorContent);
        addLog('Artículo "Pago Móvil" añadido.');

        const articlesInSection = await getArticlesBySection(mediosDePagoId);
        addLog(`Artículos en la sección "Medios de Pago": ${JSON.stringify(articlesInSection)}`);

        addLog('Obteniendo artículo "Pago Móvil" por slug...');
        const fetchedArticle = await getArticleBySlug('pago-movil-vz');
        addLog(`Artículo recuperado: ${JSON.stringify(fetchedArticle, null, 2)}`);

        if (fetchedArticle && fetchedArticle.content && fetchedArticle.content.blocks[0].data.text === 'Pago Móvil Interbancario') {
          addLog('¡Prueba de contenido Editor.js exitosa!');
        } else {
          addLog('ERROR: El contenido del artículo no coincide o no se pudo cargar.');
        }

        // --- Prueba de persistencia (opcional, requiere recargar la página) ---
        addLog('Para probar la persistencia, recarga esta página. Deberías ver los mismos logs sin añadir duplicados (si las claves UNIQUE funcionan).');
        addLog('Si quieres reiniciar la DB, borra los datos del sitio en las herramientas de desarrollo del navegador (Application -> IndexedDB).');


      } catch (error) {
        addLog(`ERROR GENERAL: ${error.message}`);
        console.error('Error durante las pruebas de DB:', error);
      } finally {
        addLog('--- Pruebas de DB Finalizadas ---');
        // No cerrar la DB aquí si otros componentes la van a usar.
        // closeDatabase(); // Solo si sabes que ya no la necesitarás en esta sesión
      }
    };

    runTests();
  }, []); // Se ejecuta solo una vez al montar el componente

  return (
    <div style={{ padding: '20px', fontFamily: 'monospace', whiteSpace: 'pre-wrap', backgroundColor: '#f0f0f0', border: '1px solid #ccc' }}>
      <h2>Resultados de la Prueba de Base de Datos</h2>
      {log.map((entry, index) => (
        <p key={index} style={{ margin: '0', padding: '2px 0' }}>{entry}</p>
      ))}
    </div>
  );
};

export default DbTestComponent;