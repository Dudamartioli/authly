import 'dotenv/config';
import { getPool, closePool } from '../src/config/database.js';

const expected = ['users', 'sessions', 'email_verification_tokens', 'password_reset_tokens', 'audit_logs'];
try {
    const db = getPool();
    const result = await db.query('SELECT current_database() AS name');
    console.log(`Conexão estabelecida com: ${result.rows[0].name}`);
    const tables = await db.query(`SELECT table_name FROM information_schema.tables
        WHERE table_schema = 'public' AND table_type = 'BASE TABLE'`);
    const names = tables.rows.map(row => row.table_name);
    for (const name of expected) console.log(`${names.includes(name) ? 'OK' : 'FALTANDO'}: ${name}`);
    if (expected.some(name => !names.includes(name))) throw new Error('Migração inicial incompleta.');
    console.log('Banco de dados pronto para o próximo bloco.');
} catch (error) {
    console.error('Falha na verificação do banco:', error.code || error.message);
    process.exitCode = 1;
} finally {
    await closePool();
}
