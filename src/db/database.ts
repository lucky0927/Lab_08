import * as SQLite from 'expo-sqlite';

export async function initDatabase(db: SQLite.SQLiteDatabase) {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS expenses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      amount REAL NOT NULL,
      category TEXT NOT NULL,
      date TEXT NOT NULL
    );
  `);
}

export async function addExpense(
  db: SQLite.SQLiteDatabase,
  title: string,
  amount: number,
  category: string
) {
  const date = new Date().toISOString().split('T')[0];
  const result = await db.runAsync(
    'INSERT INTO expenses (title, amount, category, date) VALUES (?, ?, ?, ?)',
    [title, amount, category, date]
  );
  return result.lastInsertRowId;
}

export async function getFilteredExpenses(
  db: SQLite.SQLiteDatabase,
  category: string,
  searchQuery: string
) {
  let query = 'SELECT * FROM expenses WHERE 1=1';
  const params: any[] = [];

  if (category !== 'All') {
    query += ' AND category = ?';
    params.push(category);
  }

  if (searchQuery.trim() !== '') {
    query += ' AND title LIKE ?';
    params.push(`%${searchQuery.trim()}%`);
  }

  query += ' ORDER BY id DESC';
  return await db.getAllAsync<{
    id: number;
    title: string;
    amount: number;
    category: string;
    date: string;
  }>(query, params);
}

export async function getFilteredTotal(
  db: SQLite.SQLiteDatabase,
  category: string,
  searchQuery: string
) {
  let query = 'SELECT SUM(amount) as total FROM expenses WHERE 1=1';
  const params: any[] = [];

  if (category !== 'All') {
    query += ' AND category = ?';
    params.push(category);
  }

  if (searchQuery.trim() !== '') {
    query += ' AND title LIKE ?';
    params.push(`%${searchQuery.trim()}%`);
  }

  const result = await db.getFirstAsync<{ total: number | null }>(query, params);
  return result?.total ?? 0;
}

export async function updateExpense(
  db: SQLite.SQLiteDatabase,
  id: number,
  title: string,
  amount: number,
  category: string
) {
  await db.runAsync(
    'UPDATE expenses SET title = ?, amount = ?, category = ? WHERE id = ?',
    [title, amount, category, id]
  );
}

export async function deleteExpense(db: SQLite.SQLiteDatabase, id: number) {
  await db.runAsync('DELETE FROM expenses WHERE id = ?', [id]);
}