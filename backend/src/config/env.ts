import * as dotenv from 'dotenv';
import path from 'path';

/**
 * Load env variables
 */
dotenv.config({
  path: path.join(__dirname, '../../../.env')
});

/**
 * Development, production or test enviroment
 */
export const ENV = process.env.NODE_ENV || 'development';
export const IS_DEV = ENV === 'development';

/**
 * Server port
 */
export const PORT = Number(process.env.BACKEND_PORT) || 8000;

/**
 * Database host and port
 */
export const DB_HOST = process.env.DB_HOST || 'localhost';
export const DB_PORT = Number(process.env.DB_PORT) || 5432;

/**
 * Database credentials
 */
export const DB_USER = process.env.DB_USER || 'root';
export const DB_PASS = process.env.DB_PASS || '';

/**
 * Redis host and port
 */
export const REDIS_HOST = process.env.REDIS_HOST || '127.0.0.1';
export const REDIS_PORT = Number(process.env.REDIS_PORT) || 6379;
export const REDIS_PASSWORD = process.env.REDIS_PASSWORD || undefined;

/**
 * Session secret
 */
export const SESSION_SECRET = process.env.SESSION_SECRET || 'example-secret';

/**
 * E-mail credentials (e-mail from)
 */
export const OWNER_EMAIL = process.env.OWNER_EMAIL || 'example-email@mail.com';
export const OWNER_PASS = process.env.OWNER_PASS || 'example-password';

/**
 * Restaurant owner credentials (e-mail TO)
 */
export const VERIFIER_EMAIL = process.env.VERIFIER_EMAIL || 'example-reciever@mail.com';

/**
 * Initial Admin default password
 */
export const DEFAULT_ADMIN_PASS = 'FAKEpassword123';
export const INITIAL_ADMIN_PASS = process.env.INITIAL_ADMIN_PASS || DEFAULT_ADMIN_PASS;

/**
 * The fallbacks above are public, so never run in production with them
 */
if (ENV === 'production') {
  if (!process.env.SESSION_SECRET || SESSION_SECRET === 'example-secret') {
    throw new Error('SESSION_SECRET must be set in production');
  }

  if (INITIAL_ADMIN_PASS === DEFAULT_ADMIN_PASS) {
    throw new Error('INITIAL_ADMIN_PASS must be set in production');
  }
}

/**
 * Frontend url
 */
export const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000';

/**
 * Cookie url
 */
export const COOKIE_URL = process.env.COOKIE_URL || 'localhost';

/**
 * Backend url
 */
export const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:8000';

/**
 * Socket url
 */
export const SOCKET_URL = process.env.SOCKET_URL || 'http://localhost:8000';

export default {
  ENV,
  IS_DEV,
  PORT,
  DB_HOST,
  DB_PORT,
  DB_USER,
  DB_PASS,
  REDIS_HOST,
  REDIS_PORT,
  REDIS_PASSWORD,
  SESSION_SECRET,
  OWNER_EMAIL,
  OWNER_PASS,
  VERIFIER_EMAIL,
  INITIAL_ADMIN_PASS,
  FRONTEND_URL,
  COOKIE_URL,
  BACKEND_URL,
  SOCKET_URL
};
