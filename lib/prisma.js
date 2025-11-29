import "dotenv/config";
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import Database from "better-sqlite3";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../generated/prisma/client.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Ruta absoluta al archivo de base de datos
const dbPath = join(__dirname, "..", "shortenedLinks.db");

const db = new Database(dbPath);
const adapter = new PrismaBetterSqlite3(db);
const prisma = new PrismaClient({ adapter });

export { prisma };
