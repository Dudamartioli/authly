const button = document.querySelector('#check-api');
const status = document.querySelector('#status');
const indicator = document.querySelector('#indicator');

button.addEventListener('click', async () => {
  button.disabled = true;
  status.textContent = 'Verificando conexão...';
  indicator.dataset.state = 'pending';
  try {
    const response = await fetch('/api/v1/health', { cache: 'no-store' });
    if (!response.ok) throw new Error('Resposta inválida');
    const data = await response.json();
    if (data.status !== 'ok') throw new Error('API indisponível');
    status.textContent = 'API online. Comunicação estabelecida com sucesso.';
    indicator.dataset.state = 'online';
  } catch {
    status.textContent = 'Não foi possível conectar à API. Verifique o servidor.';
    indicator.dataset.state = 'error';
  } finally {
    button.disabled = false;
  }
});
