# Authly

Sistema de autenticação e gerenciamento de identidade — projeto de portfólio em desenvolvimento.

## Bloco 02 — Ambiente inicial

HTML, JavaScript, Tailwind CSS, Node.js e Express. A API possui um endpoint de verificação de disponibilidade. Autenticação e PostgreSQL ainda não foram implementados.

## Como executar (PowerShell)

Requisitos: Node.js 22 ou superior compatível com as dependências e npm.

```powershell
npm install
Copy-Item .env.example .env
npm start
```

Abra http://localhost:3000 no navegador. Para verificar a API: http://localhost:3000/api/v1/health.

## Testes

```powershell
npm test
```

Para desenvolver, use `npm run dev` e, em outro terminal, `npm run css:watch`. A página deve ser aberta pelo Express, não pelo Live Server.

O arquivo `.env` é local. Nunca publique credenciais no GitHub. O `package-lock.json` gerado por `npm install` deve ser versionado.
