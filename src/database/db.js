// src/database/db.js
import initSqlJs from 'sql.js';
import { openDB } from 'idb';

// Importa el archivo WASM. Vite se encarga de servirlo correctamente.
import sqlWasm from 'sql.js/dist/sql-wasm.wasm?url';

let DB = null; // Instancia de la base de datos SQLite

// --- Nombres y claves para IndexedDB ---
const DB_NAME = 'wiki_mc';
const DB_VERSION = 2; // ¡Incrementamos la versión de la base de datos para la migración!
const STORE_NAME = 'sqliteStore'; // Nombre del almacén de objetos para la DB
const IMAGE_STORE_NAME = 'imageStore'; // ¡Nuevo almacén de objetos para imágenes!
const DB_FILE_KEY = 'wiki_mc.sqlite';

/**
 * Obtiene una instancia de la base de datos IndexedDB.
 * Si no existe, la crea con los almacenes de objetos.
 * @returns {Promise<IDBDatabase>} Una promesa que resuelve con la instancia de IndexedDB.
 */
async function getIndexedDB() {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db, oldVersion) {
      if (oldVersion < 1) {
        db.createObjectStore(STORE_NAME);
      }
      if (oldVersion < 2) {
        // En la versión 2, creamos el almacén para las imágenes.
        db.createObjectStore(IMAGE_STORE_NAME);
      }
    },
  });
}

/**
 * Guarda el estado actual de la base de datos SQLite en IndexedDB.
 * @returns {Promise<void>}
 */
export async function saveDatabaseToIndexedDB() {
  if (!DB) {
    console.warn('No hay instancia de base de datos SQLite para guardar.');
    return;
  }
  try {
    const binaryData = DB.export();
    const idb = await getIndexedDB();
    await idb.put(STORE_NAME, binaryData, DB_FILE_KEY);
    console.log(`Base de datos SQLite '${DB_FILE_KEY}' guardada en IndexedDB.`);
  } catch (err) {
    console.error('Error al guardar la base de datos en IndexedDB:', err);
    throw err;
  }
}

/**
 * Guarda una imagen en IndexedDB y devuelve su ID único.
 * @param {Blob} imageBlob - El objeto Blob del archivo de imagen.
 * @returns {Promise<string>} Una promesa que resuelve con el ID único de la imagen.
 */
export async function saveImageToIndexedDB(imageBlob) {
  const idb = await getIndexedDB();
  const tx = idb.transaction(IMAGE_STORE_NAME, 'readwrite');
  const store = tx.objectStore(IMAGE_STORE_NAME);

  // Generar un ID único para la imagen
  const id = Date.now().toString() + Math.random().toString(36).substring(2, 9);
  await store.put(imageBlob, id);
  await tx.done; // Esperar a que la transacción termine
  console.log(`Imagen guardada en IndexedDB con ID: ${id}`);
  return id;
}

/**
 * Obtiene una imagen de IndexedDB por su ID.
 * @param {string} id - El ID único de la imagen.
 * @returns {Promise<Blob | undefined>} Una promesa que resuelve con el objeto Blob de la imagen.
 */
export async function getImageFromIndexedDB(id) {
  const idb = await getIndexedDB();
  return idb.get(IMAGE_STORE_NAME, id);
}

/**
 * Inicializa la base de datos SQLite con persistencia usando IndexedDB.
 * @returns {Promise<SQL.Database>} Una promesa que resuelve con la instancia de la base de datos SQLite.
 */
export async function initializeDatabase() {
  if (DB) {
    console.log('La base de datos SQLite ya está inicializada.');
    return DB;
  }

  try {
    const SQL = await initSqlJs({
      locateFile: (file) => sqlWasm,
    });

    const idb = await getIndexedDB();
    const storedData = await idb.get(STORE_NAME, DB_FILE_KEY);

    if (storedData) {
      DB = new SQL.Database(new Uint8Array(storedData));
      console.log(`Base de datos SQLite '${DB_FILE_KEY}' cargada desde IndexedDB.`);
    } else {
      DB = new SQL.Database();
      console.log(`Nueva base de datos SQLite '${DB_FILE_KEY}' creada (primera inicialización).`);
    }

    await DB.exec('PRAGMA foreign_keys = ON;');
    console.log('PRAGMA foreign_keys = ON; habilitado.');

    // --- Creación de Tablas (IF NOT EXISTS asegura idempotencia) ---
    await DB.exec(`
      CREATE TABLE IF NOT EXISTS countries (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL UNIQUE
      );
    `);
    await DB.exec(`
      CREATE TABLE IF NOT EXISTS sections (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        country_id INTEGER NOT NULL,
        name TEXT NOT NULL,
        slug TEXT NOT NULL UNIQUE,
        FOREIGN KEY (country_id) REFERENCES countries(id) ON DELETE CASCADE
      );
    `);
    await DB.exec(`
      CREATE TABLE IF NOT EXISTS articles (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        section_id INTEGER NOT NULL,
        title TEXT NOT NULL,
        slug TEXT NOT NULL UNIQUE,
        content TEXT NOT NULL,
        FOREIGN KEY (section_id) REFERENCES sections(id) ON DELETE CASCADE
      );
    `);

    await saveDatabaseToIndexedDB();

    return DB;
  } catch (err) {
    console.error('Error al inicializar la base de datos SQLite:', err);
    throw err;
  }
}

/**
 * Ejecuta una consulta SQL en la base de datos.
 * @param {string} sql - La sentencia SQL a ejecutar.
 * @param {Object} [params={}] - Parámetros para la sentencia preparada.
 * @returns {Array<Object>|{success: boolean}} El resultado de la consulta o un objeto de éxito.
 */
export async function executeSql(sql, params = {}) {
  if (!DB) {
    await initializeDatabase();
  }
  try {
    const isDML = sql.trim().toLowerCase().startsWith('insert') ||
                   sql.trim().toLowerCase().startsWith('update') ||
                   sql.trim().toLowerCase().startsWith('delete');

    if (isDML) {
      const stmt = DB.prepare(sql);
      stmt.run(params);
      stmt.free();
      await saveDatabaseToIndexedDB();
      return { success: true };
    } else {
      const result = DB.exec(sql, params);
      return result;
    }
  } catch (err) {
    console.error(`Error ejecutando SQL [${sql}] con params [${JSON.stringify(params)}]:`, err);
    throw err;
  }
}

// --- Funciones CRUD (no necesitan cambios ya que la lógica de la imagen está en EditorBlock) ---

export async function addCountry(name) {
  const sql = 'INSERT INTO countries (name) VALUES (:name)';
  return executeSql(sql, { ':name': name });
}

export async function getCountries() {
  const sql = 'SELECT id, name FROM countries';
  const result = await executeSql(sql);
  if (result.length > 0) {
    const columns = result[0].columns;
    return result[0].values.map(row => {
      let obj = {};
      columns.forEach((col, idx) => {
        obj[col] = row[idx];
      });
      return obj;
    });
  }
  return [];
}

export async function addSection(countryId, name, slug) {
  const sql = 'INSERT INTO sections (country_id, name, slug) VALUES (:country_id, :name, :slug)';
  return executeSql(sql, { ':country_id': countryId, ':name': name, ':slug': slug });
}

export async function getSectionsByCountry(countryId) {
  const sql = 'SELECT id, name, slug FROM sections WHERE country_id = :country_id';
  const result = await executeSql(sql, { ':country_id': countryId });
  if (result.length > 0) {
    const columns = result[0].columns;
    return result[0].values.map(row => {
      let obj = {};
      columns.forEach((col, idx) => {
        obj[col] = row[idx];
      });
      return obj;
    });
  }
  return [];
}

export async function addArticle(sectionId, title, slug, content) {
  const sql = 'INSERT INTO articles (section_id, title, slug, content) VALUES (:section_id, :title, :slug, :content)';
  return executeSql(sql, { ':section_id': sectionId, ':title': title, ':slug': slug, ':content': JSON.stringify(content) });
}

export async function updateArticle(articleId, newTitle, newSlug, newContent) {
  const sql = `
    UPDATE articles
    SET title = :title, slug = :slug, content = :content
    WHERE id = :id;
  `;
  return executeSql(sql, {
    ':id': articleId,
    ':title': newTitle,
    ':slug': newSlug,
    ':content': JSON.stringify(newContent)
  });
}

export async function getArticleBySlug(slug) {
  const sql = 'SELECT id, section_id, title, slug, content FROM articles WHERE slug = :slug LIMIT 1';
  const result = await executeSql(sql, { ':slug': slug });
  if (result.length > 0 && result[0].values.length > 0) {
    const columns = result[0].columns;
    const row = result[0].values[0];
    let obj = {};
    columns.forEach((col, idx) => {
      obj[col] = row[idx];
    });
    obj.content = JSON.parse(obj.content);
    return obj;
  }
  return null;
}

export async function exportDatabaseAsSql() {
  if (!DB) {
    console.warn('No hay instancia de base de datos SQLite para exportar.');
    return;
  }
  try {
    let sqlScript = `PRAGMA foreign_keys = OFF;\n`;
    sqlScript += `DELETE FROM articles;\n`;
    sqlScript += `DELETE FROM sections;\n`;
    sqlScript += `DELETE FROM countries;\n`;
    sqlScript += `VACUUM;\n`;
    sqlScript += `CREATE TABLE IF NOT EXISTS countries (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL UNIQUE);\n`;
    sqlScript += `CREATE TABLE IF NOT EXISTS sections (id INTEGER PRIMARY KEY AUTOINCREMENT, country_id INTEGER NOT NULL, name TEXT NOT NULL, slug TEXT NOT NULL UNIQUE, FOREIGN KEY (country_id) REFERENCES countries(id) ON DELETE CASCADE);\n`;
    sqlScript += `CREATE TABLE IF NOT EXISTS articles (id INTEGER PRIMARY KEY AUTOINCREMENT, section_id INTEGER NOT NULL, title TEXT NOT NULL, slug TEXT NOT NULL UNIQUE, content TEXT NOT NULL, FOREIGN KEY (section_id) REFERENCES sections(id) ON DELETE CASCADE);\n`;

    const countriesResult = DB.exec('SELECT id, name FROM countries;');
    if (countriesResult.length > 0 && countriesResult[0].values.length > 0) {
      countriesResult[0].values.forEach(row => {
        sqlScript += `INSERT INTO countries (id, name) VALUES (${row[0]}, '${row[1].replace(/'/g, "''")}');\n`;
      });
    }

    const sectionsResult = DB.exec('SELECT id, country_id, name, slug FROM sections;');
    if (sectionsResult.length > 0 && sectionsResult[0].values.length > 0) {
      sectionsResult[0].values.forEach(row => {
        sqlScript += `INSERT INTO sections (id, country_id, name, slug) VALUES (${row[0]}, ${row[1]}, '${row[2].replace(/'/g, "''")}', '${row[3].replace(/'/g, "''")}');\n`;
      });
    }

    const articlesResult = DB.exec('SELECT id, section_id, title, slug, content FROM articles;');
    if (articlesResult.length > 0 && articlesResult[0].values.length > 0) {
      articlesResult[0].values.forEach(row => {
        const contentEscaped = row[4].replace(/'/g, "''");
        sqlScript += `INSERT INTO articles (id, section_id, title, slug, content) VALUES (${row[0]}, ${row[1]}, '${row[2].replace(/'/g, "''")}', '${row[3].replace(/'/g, "''")}', '${contentEscaped}');\n`;
      });
    }
    sqlScript += `PRAGMA foreign_keys = ON;\n`;

    const blob = new Blob([sqlScript], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${DB_NAME}.sql`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    console.log(`Base de datos exportada como '${DB_NAME}.sql'`);

  } catch (err) {
    console.error('Error al exportar la base de datos como SQL:', err);
    throw err;
  }
}