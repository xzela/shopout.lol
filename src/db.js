import Dexie from 'dexie';
import categories from './data/categories.json';
export const db = new Dexie('shopout');

db.version(1).stores({
  items: '++id, name, checked, quantity, categoryId',
  categories: '++id, name, color',
});
db.on('populate', (transaction) => {
  transaction.categories.bulkAdd(categories);
});

db.open();
