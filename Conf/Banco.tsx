import * as SQLite from "expo-sqlite";

async function Conexao() {
  return await SQLite.openDatabaseAsync("ComprasDB");
}

async function createTable(db: SQLite.SQLiteDatabase) {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS ITEM ( 
      ID_ITEM INTEGER PRIMARY KEY AUTOINCREMENT, 
      NOME TEXT,
      QUANTIDADE TEXT
    );
  `);
  console.log("Tabela de itens criada com sucesso.");
}

async function inserirItem(
  db: SQLite.SQLiteDatabase,
  nome: string,
  quantidade: string
) {
  await db.runAsync("INSERT INTO ITEM (NOME, QUANTIDADE) VALUES (?, ?)", [
    nome,
    quantidade,
  ]);
}

async function selectItens(db: SQLite.SQLiteDatabase) {
  return await db.getAllAsync("SELECT * FROM ITEM");
}

async function selectItemId(db: SQLite.SQLiteDatabase, id: number) {
  return await db.getFirstAsync("SELECT * FROM ITEM WHERE ID_ITEM = ?", [id]);
}

async function updateItem(
  db: SQLite.SQLiteDatabase,
  id: number,
  nome: string,
  quantidade: string
) {
  await db.runAsync("UPDATE ITEM SET NOME = ?, QUANTIDADE = ? WHERE ID_ITEM = ?", [
    nome,
    quantidade,
    id,
  ]);
}

async function deleteItem(db: SQLite.SQLiteDatabase, id: number) {
  await db.runAsync("DELETE FROM ITEM WHERE ID_ITEM = ?", [id]);
}

export {
  Conexao,
  createTable,
  inserirItem,
  selectItens,
  selectItemId,
  updateItem,
  deleteItem,
};