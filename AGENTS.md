# AGENTS.md

Clone do TabNews desenvolvido para o curso.dev com o apoio de agentes de IA.

## Princípios

- Prefira sempre a solução mais simples que resolva o problema.
- Não adicione dependências, arquivos ou configurações sem necessidade real.
- Escreva código, comentários e documentação seguindo o estilo do que já existe no projeto.

## Stack e estrutura

- Next.js com React, em JavaScript.
- As rotas usam o App Router: cada pasta em `app/` é um segmento de rota, e o arquivo `page.js` dela define a página. O layout raiz fica em `app/layout.js`.
- As rotas de API ficam em `app/api/v1/<rota>/route.js`.
- O acesso ao banco passa por `infra/database.js`. Se `DATABASE_URL` existir (como nos deploys da Vercel), ela tem preferência e a conexão usa SSL; senão, ele usa as variáveis `POSTGRES_*`, que em desenvolvimento vêm do `.env.development`.
- `next.config.js` fixa `turbopack.root` na pasta do projeto. Não remova: sem isso, o Next.js pode adotar como raiz um projeto Node em uma pasta pai e herdar a configuração dele.

## Comandos

- `npm install`: instala as dependências.
- `npm run dev`: inicia o servidor de desenvolvimento.
- `npm run build`: gera o build de produção.
- `npm start`: serve o build de produção.
- `npm run lint`: verifica o código com o ESLint.
- `npm run format`: formata os arquivos com o Prettier.
- `npm run format:check`: verifica a formatação sem alterar os arquivos.
- `npm test`: sobe o PostgreSQL, gera o build, sobe o servidor e roda os testes com o Vitest.
- `docker compose up -d --wait`: sobe o PostgreSQL local, com as credenciais de `.env.development`, e espera ele ficar pronto.
- `docker compose down`: desliga o PostgreSQL local e apaga os dados.

## Testes

- Toda rota, de página ou de API, precisa de um teste E2E em `tests/`.
- Os testes E2E fazem requisições HTTP ao servidor de verdade, rodando o build de produção, e passam pelo banco de verdade. Não use mocks do servidor nem do banco.

## Fluxo de trabalho

- Siga o GitHub Flow: crie cada branch a partir da `main` atualizada (`git checkout main && git pull`), abra um PR para a `main` e, depois do merge, apague a branch local e a remota.
- Antes de concluir uma alteração, rode `npm run build` e confira o resultado em `npm run dev`.
- Instale dependências com versão exata e mantenha o `package-lock.json` versionado.
- Rode `npm audit` ao mudar dependências e informe qualquer vulnerabilidade encontrada.
- Não versione `node_modules` nem `.next`.
- Só faça commit ou push quando for solicitado.

## Solução de problemas

- Erros inesperados no servidor de desenvolvimento após mudar a configuração costumam vir de cache antigo. Pare o servidor, apague a pasta `.next` e inicie de novo.
