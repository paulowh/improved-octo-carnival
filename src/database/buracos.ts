import * as SQLite from 'expo-sqlite';

export type Buraco = {
  id: number;
  rua: string;
  bairro: string;
  numero: string | null;
  cidade: string;
  estado: string;
  observacoes: string | null;
  foto_uri: string;
  status: string;
  criado_em: string;
};

export async function listarBuracos(db: SQLite.SQLiteDatabase) {
  return db.getAllAsync<Buraco>(
    'SELECT * FROM buracos ORDER BY criado_em DESC'
  );
}

export async function criarBuraco(
  db: SQLite.SQLiteDatabase,
  usuarioId: number,
  dados: {
    rua: string;
    bairro: string;
    numero?: string;
    cidade: string;
    estado: string;
    observacoes?: string;
    fotoUri: string;
    latitude?: number;
    longitude?: number;
  }
) {
  await db.runAsync(
    `INSERT INTO buracos
      (usuario_id, rua, bairro, numero, cidade, estado, observacoes, foto_uri, latitude, longitude)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      usuarioId,
      dados.rua,
      dados.bairro,
      dados.numero ?? null,
      dados.cidade,
      dados.estado,
      dados.observacoes ?? null,
      dados.fotoUri,
      dados.latitude ?? null,
      dados.longitude ?? null,
    ]
  );
}
