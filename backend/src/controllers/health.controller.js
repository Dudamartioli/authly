// Verifica apenas se a API está respondendo; ainda não existe banco conectado.
export function checkHealth(req, res) {
  res.status(200).json({ status: 'ok', service: 'authly-api' });
}
