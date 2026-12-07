import { db } from "./index.js"

const createUserTable = async () => {
  await db.query('DROP TABLE IF EXISTS users');
  await db.query(`CREATE TABLE users (
    id uuid PRIMARY KEY DEFAULT uuidv7(),
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT UNIQUE NOT NULL,
    verified BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
    );
  `)
};
