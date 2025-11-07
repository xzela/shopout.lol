import Dexie from 'dexie';

export const db = new Dexie('shopout');

db.version(1).stores({
  items: '++id, name, checked, quantity, categoryId',
  categories: '++id, name, color',
});
