import express from 'express';
import helmet from 'helmet';
import { fileURLToPath } from 'node:url';
import healthRoutes from './routes/health.routes.js';

const app = express();
const publicPath = fileURLToPath(new URL('../../frontend/public/', import.meta.url));

// Cabeçalhos de segurança e leitura de JSON.
app.disable('x-powered-by');
app.use(helmet({ contentSecurityPolicy: { directives: { upgradeInsecureRequests: process.env.NODE_ENV === 'production' ? [] : null } }, strictTransportSecurity: process.env.NODE_ENV === 'production' ? undefined : false }));
app.use(express.json({ limit: '16kb' }));
app.use('/api/v1', healthRoutes);
app.use('/api', (req, res) => res.status(404).json({ error: 'Rota não encontrada.' }));
app.use(express.static(publicPath));
app.use((req, res) => res.status(404).send('Página não encontrada.'));

// A assinatura com quatro argumentos identifica um middleware de erros.
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'JSON inválido.' });
  if (err.type === 'entity.too.large') return res.status(413).json({ error: 'Requisição muito grande.' });
  console.error('Falha interna:', err.name);
  return res.status(500).json({ error: 'Erro interno do servidor.' });
});

export default app;
