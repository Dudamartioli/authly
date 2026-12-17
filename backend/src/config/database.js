import pg from 'pg';
const { Pool } = pg;

// Valida a configuração antes de abrir qualquer conexão.
export function getDatabaseConfig(env = process.env) {
    const required = ['DB_HOST', 'DB_NAME', 'DB_USER', 'DB_PASSWORD'];
    for (const key of required) {
        if (!env[key] || !env[key].trim()) throw new Error(`Variável obrigatória: ${key}`);
    }
    const port = Number(env.DB_PORT || 5432);
    if (!Number.isInteger(port) || port < 1 || port > 65535) {
        throw new Error('DB_PORT inválida.');
    }
    return {
        host: env.DB_HOST,
        port,
        database: env.DB_NAME,
        user: env.DB_USER,
        password: env.DB_PASSWORD,
        max: 10,
        connectionTimeoutMillis: 5000,
        idleTimeoutMillis: 30000
    };
}

// Cria o pool apenas quando necessário; os testes HTTP antigos continuam independentes do banco.
let pool;
export function getPool() {
    if (!pool) {
        pool = new Pool(getDatabaseConfig());
        pool.on('error', () => console.error('Falha em conexão ociosa do PostgreSQL.'));
    }
    return pool;
}

export async function closePool() {
    if (pool) {
        await pool.end();
        pool = undefined;
    }
}
