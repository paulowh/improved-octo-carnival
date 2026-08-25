import * as SQLite from 'expo-sqlite';

export async function migrarBanco(db: SQLite.SQLiteDatabase) {
  await db.execAsync(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      telefone TEXT,
      senha_hash TEXT NOT NULL,
      criado_em TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS buracos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      usuario_id INTEGER NOT NULL,
      rua TEXT NOT NULL,
      bairro TEXT NOT NULL,
      numero TEXT,
      cidade TEXT NOT NULL,
      estado TEXT NOT NULL,
      observacoes TEXT,
      latitude REAL,
      longitude REAL,
      foto_uri TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pendente',
      criado_em TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_buracos_usuario_id ON buracos(usuario_id);
    CREATE INDEX IF NOT EXISTS idx_buracos_cidade ON buracos(cidade);
    CREATE INDEX IF NOT EXISTS idx_buracos_bairro ON buracos(bairro);
  `);
}