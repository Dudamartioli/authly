import { describe, it, expect } from 'vitest';
import { getDatabaseConfig } from '../src/config/database.js';

const env = { DB_HOST: 'localhost', DB_NAME: 'authly', DB_USER: 'test', DB_PASSWORD: 'ficticia' };
describe('Configuração do PostgreSQL', () => {
    it('usa a porta padrão e os dados do ambiente', () => {
        expect(getDatabaseConfig(env)).toMatchObject({ host: 'localhost', port: 5432, database: 'authly', user: 'test' });
    });
    it('aceita uma porta personalizada', () => {
        expect(getDatabaseConfig({ ...env, DB_PORT: '5433' }).port).toBe(5433);
    });
    it('rejeita credenciais ausentes', () => {
        expect(() => getDatabaseConfig({ ...env, DB_PASSWORD: '' })).toThrow('DB_PASSWORD');
    });
    it('rejeita portas inválidas', () => {
        expect(() => getDatabaseConfig({ ...env, DB_PORT: '70000' })).toThrow('DB_PORT');
    });
});
