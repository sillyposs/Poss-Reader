// Keeps everything on this device, in the browser's own database.
let dbp;
function db() {
  dbp ||= new Promise((ok, no) => {
    const q = indexedDB.open('poss-reader', 1);
    q.onupgradeneeded = () => {
      q.result.createObjectStore('books', { keyPath: 'id' });
      q.result.createObjectStore('texts', { keyPath: 'id' });
      q.result.createObjectStore('kv');
    };
    q.onsuccess = () => {
      // Lets a newer version of the app update the database.
      q.result.onversionchange = () => { q.result.close(); dbp = null; };
      // iPhones sometimes drop the connection while the app is in the background.
      q.result.onclose = () => { dbp = null; };
      ok(q.result);
    };
    q.onerror = () => { dbp = null; no(q.error); };
  });
  return dbp;
}
async function run(stores, mode, fn, again = true) {
  try {
    const d = await db();
    return await new Promise((ok, no) => {
      const tx = d.transaction(stores, mode);
      const req = fn(tx);
      tx.oncomplete = () => ok(req?.result);
      tx.onerror = tx.onabort = () => no(tx.error || new Error('Storage stopped'));
    });
  } catch (e) {
    if (again && e?.name === 'InvalidStateError') { dbp = null; return run(stores, mode, fn, false); }
    throw e;
  }
}
export const allBooks = () => run('books', 'readonly', (t) => t.objectStore('books').getAll());
export const putBook = (b) => run('books', 'readwrite', (t) => { t.objectStore('books').put(b); });
export const getText = async (id) => (await run('texts', 'readonly', (t) => t.objectStore('texts').get(id)))?.blocks || [];
export const getKV = (k) => run('kv', 'readonly', (t) => t.objectStore('kv').get(k));
export const setKV = (k, v) => run('kv', 'readwrite', (t) => { t.objectStore('kv').put(v, k); });
/** Saves a book and its changed chapter texts together, so they can't disagree. */
export const saveBook = (book, texts = [], removed = []) => run(['books', 'texts'], 'readwrite', (t) => {
  t.objectStore('books').put(book);
  for (const x of texts) t.objectStore('texts').put(x);
  for (const id of removed) t.objectStore('texts').delete(id);
});
export const deleteBook = (book) => run(['books', 'texts'], 'readwrite', (t) => {
  t.objectStore('books').delete(book.id);
  for (const c of book.chapters) t.objectStore('texts').delete(c.id);
});
