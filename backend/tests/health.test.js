import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';

describe('Base da API', () => {
  it('responde ao health check', async () => {
    const response = await request(app).get('/api/v1/health');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok', service: 'authly-api' });
  });
  it('retorna 404 para endpoint inexistente', async () => {
    const response = await request(app).get('/api/v1/inexistente');
    expect(response.status).toBe(404);
    expect(response.body.error).toBeDefined();
  });
  it('envia cabeçalhos de segurança', async () => {
    const response = await request(app).get('/api/v1/health');
    expect(response.headers['x-content-type-options']).toBe('nosniff');
    expect(response.headers['x-powered-by']).toBeUndefined();
  });
});
