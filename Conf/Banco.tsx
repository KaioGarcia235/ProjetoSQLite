import * as SQLite from "expo-sqlite";

async function Conexao() {
  return await SQLite.openDatabaseAsync("FilmesDB");
}

async function createTable(db: SQLite.SQLiteDatabase) {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS FILME ( 
      ID_FILME INTEGER PRIMARY KEY AUTOINCREMENT, 
      TITULO TEXT,
      ANO TEXT
    );
  `);
  console.log("Tabela de filmes criada com sucesso.");
}

async function inserirFilme(
  db: SQLite.SQLiteDatabase,
  titulo: string,
  ano: string
) {
  await db.runAsync("INSERT INTO FILME (TITULO, ANO) VALUES (?, ?)", [
    titulo,
    ano,
  ]);
}

async function selectFilmes(db: SQLite.SQLiteDatabase) {
  return await db.getAllAsync("SELECT * FROM FILME");
}

async function selectFilmeId(db: SQLite.SQLiteDatabase, id: number) {
  return await db.getFirstAsync("SELECT * FROM FILME WHERE ID_FILME = ?", [id]);
}

async function updateFilme(
  db: SQLite.SQLiteDatabase,
  id: number,
  titulo: string,
  ano: string
) {
  await db.runAsync("UPDATE FILME SET TITULO = ?, ANO = ? WHERE ID_FILME = ?", [
    titulo,
    ano,
    id,
  ]);
}

async function deleteFilme(db: SQLite.SQLiteDatabase, id: number) {
  await db.runAsync("DELETE FROM FILME WHERE ID_FILME = ?", [id]);
}

export {
  Conexao,
  createTable,
  inserirFilme,
  selectFilmes,
  selectFilmeId,
  updateFilme,
  deleteFilme,
};
