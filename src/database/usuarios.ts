import * as SQLite from 'expo-sqlite';
import * as Crypto from 'expo-crypto';

async function gerarHash(senha: string) {
  return Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    senha
  );
}

export async function criarUsuario(
  db: SQLite.SQLiteDatabase,
  nome: string,
  email: string,
  telefone: string,
  senha: string
) {
  const senhaHash = await gerarHash(senha);

  await db.runAsync(
    'INSERT INTO usuarios (nome, email, telefone, senha_hash) VALUES (?, ?, ?, ?)',
    [nome, email.trim().toLowerCase(), telefone.trim(), senhaHash]
  );
}

export async function autenticarUsuario(
  db: SQLite.SQLiteDatabase,
  email: string,
  senha: string
) {
  const senhaHash = await gerarHash(senha);

  const usuario = await db.getFirstAsync<{
    id: number;
    nome: string;
    email: string;
  }>(
    'SELECT id, nome, email FROM usuarios WHERE email = ? AND senha_hash = ?',
    [email.trim().toLowerCase(), senhaHash]
  );

  return usuario ?? null;
}

export async function buscarUsuarioPorEmail(
  db: SQLite.SQLiteDatabase,
  email: string
) {
  return db.getFirstAsync<{ id: number }>(
    'SELECT id FROM usuarios WHERE email = ?',
    [email.trim().toLowerCase()]
  );
}
