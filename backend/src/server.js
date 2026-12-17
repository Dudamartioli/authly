import 'dotenv/config';
import app from './app.js';

const port = Number(process.env.PORT || 3000);
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT inválida.');
}
app.listen(port, '127.0.0.1', () => {
  console.log(`Authly disponível em http://localhost:${port}`);
});
