# Banco de dados — Bloco 03

PostgreSQL 14+ local. Crie o banco `authly` no pgAdmin, abra a Query Tool desse banco e execute `database/001_initial.sql` uma vez. O script é transacional e não apaga dados existentes.

Na raiz do projeto, execute `npm install pg` e acrescente ao `.env` e ao `.env.example` (neste último, mantenha somente valores fictícios):

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=authly
DB_USER=postgres
DB_PASSWORD=senha_ficticia
```

Use a senha real apenas no `.env`. O usuário postgres é uma conveniência local; antes de publicar será necessário um usuário de aplicação com privilégios mínimos e TLS configurado conforme o provedor. Não publique o banco na internet.

Execute `node backend/scripts/check-database.js` e `npm test`. O primeiro comando faz uma conexão real e verifica a existência das cinco tabelas; os testes unitários verificam a configuração sem acessar o banco.

## Modelo

- users: identidade, hash de senha, papel, situação e confirmação de e-mail.
- sessions: sessões revogáveis, hash do identificador, expiração e informações aproximadas do navegador.
- email_verification_tokens: confirmação inicial ou troca de e-mail; registra o endereço a confirmar.
- password_reset_tokens: recuperação de senha.
- audit_logs: ações relevantes, ator e usuário afetado; não registra segredos.

Cada usuário pode ter várias sessões, tokens e registros. UUID identifica registros; não substitui autorização. Os hashes de tokens serão SHA-256 de tokens aleatórios de alta entropia; senhas terão bcrypt (com tratamento explícito do limite de bytes). As regras de expiração, uso único atômico, revogação, bloqueio de contas e atualização de updated_at serão implementadas nos serviços. O banco sozinho não autentica usuários. Não há dados reais nem administrador inicial neste bloco.
