# Arquitetura inicial

Frontend (HTML/JS/CSS) → GET /api/v1/health → Express Router → Controller → JSON.

- `app.js`: configura a aplicação Express sem abrir porta, permitindo testes.
- `server.js`: carrega o ambiente e inicia o servidor local.
- `routes`: define os endpoints.
- `controllers`: processa a requisição e envia a resposta.
- `frontend/src/styles.css`: fonte do CSS; o Tailwind gera `frontend/public/css/styles.css`.
- `backend/tests`: testes de integração HTTP com Supertest e Vitest.

A interface e a API são servidas pela mesma origem para simplificar a futura autenticação por cookies. O banco, services e repositories serão adicionados nos próximos blocos.
