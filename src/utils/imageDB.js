import { openDB } from 'idb';

const DB_NAME = 'ResumeBuilderDB';
const STORE_NAME = 'images';

const dbPromise = openDB(DB_NAME, 1, {
  upgrade(db) {
    db.createObjectStore(STORE_NAME);
  },
});

export const imageDB = {
  async set(key, val) {
    return (await dbPromise).put(STORE_NAME, val, key);
  },
  async get(key) {
    return (await dbPromise).get(STORE_NAME, key);
  },
  async delete(key) {
    return (await dbPromise).delete(STORE_NAME, key);
  },
  async clear() {
    return (await dbPromise).clear(STORE_NAME);
  },
};
