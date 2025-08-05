import * as SQLite from 'expo-sqlite';

// Conexão com o banco
async function Conexao(): Promise<SQLite.SQLiteDatabase> {
    try {
        const db = await SQLite.openDatabaseAsync('PAM2');
        console.log('Banco criado ou conectado com sucesso');
        return db;
    } catch (error) {
        console.error('Erro ao criar/conectar ao banco: ' + error);
        throw error;
    }
}

// Excluir tabela
async function dropTable(db: SQLite.SQLiteDatabase, tableName: string) {
    try {
        await db.execAsync(`DROP TABLE IF EXISTS ${tableName};`);
        console.log(`Tabela ${tableName} excluída com sucesso.`);
    } catch (error) {
        console.error(`Erro ao excluir a tabela ${tableName}: ` + error);
    }
}

// Criar tabela
async function createTable(db: SQLite.SQLiteDatabase) {
    try {
        await db.execAsync(`
            PRAGMA journal_mode = WAL;
            CREATE TABLE IF NOT EXISTS USUARIO ( 
                ID_US INTEGER PRIMARY KEY AUTOINCREMENT, 
                NOME_US VARCHAR(100),
                EMAIL_US VARCHAR(100)
            );
        `);
        console.log('Tabela criada com sucesso');
    } catch (error) {
        console.error('Erro ao criar tabela: ' + error);
    }
}

// Inserir usuário
async function inserirUsuario(db: SQLite.SQLiteDatabase, name: string, email: string) {
    try {
        await db.runAsync(
            "INSERT INTO USUARIO (NOME_US, EMAIL_US) VALUES (?, ?)",
            [name, email]
        );
        console.log("Usuário inserido com sucesso");
    } catch (error) {
        console.error('Erro ao inserir usuário: ' + error);
    }
}

// Selecionar todos os usuários
async function selectUsuario(db: SQLite.SQLiteDatabase): Promise<any[]> {
    try {
        const result = await db.getAllAsync('SELECT * FROM USUARIO');
        console.log('Usuários encontrados');
        return result;
    } catch (error) {
        console.error('Erro ao buscar usuários: ' + error);
        return [];
    }
}

// Selecionar usuário por ID
async function selectUsuarioId(db: SQLite.SQLiteDatabase, id: number): Promise<any | null> {
    try {
        const result = await db.getFirstAsync('SELECT * FROM USUARIO WHERE ID_US = ?', [id]);
        if (result) {
            console.log(`Usuário com ID ${id} encontrado`);
        } else {
            console.log(`Nenhum usuário encontrado com ID ${id}`);
        }
        return result;
    } catch (error) {
        console.error('Erro ao buscar usuário: ' + error);
        return null;
    }
}

// Deletar usuário
async function deleteUsuario(db: SQLite.SQLiteDatabase, id: number) {
    try {
        await db.runAsync('DELETE FROM USUARIO WHERE ID_US = ?', [id]);
        console.log(`Usuário com ID ${id} excluído com sucesso.`);
    } catch (error) {
        console.error(`Erro ao excluir usuário com ID ${id}: ` + error);
    }
}

// Atualizar usuário
async function updateUsuario(db: SQLite.SQLiteDatabase, id: number, name: string, email: string) {
    try {
        await db.runAsync(
            'UPDATE USUARIO SET NOME_US = ?, EMAIL_US = ? WHERE ID_US = ?',
            [name, email, id]
        );
        console.log(`Usuário com ID ${id} atualizado com sucesso.`);
    } catch (error) {
        console.error(`Erro ao atualizar usuário com ID ${id}: ` + error);
    }
}

export { Conexao, createTable, inserirUsuario, selectUsuario, selectUsuarioId, dropTable, deleteUsuario, updateUsuario };
