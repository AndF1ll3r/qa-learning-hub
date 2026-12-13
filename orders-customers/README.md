# Loja EBAC • Testes de pedidos e clientes

O projeto exercita a API REST do [servidor de demonstração da EBAC](https://github.com/EBAC-QE/ebac-demo-store-server/tree/05168f414a90fcbc93b81a5879aff0a9f5a7253a). O PactumJS envia requisições HTTP, o Node.js executa os testes e o Ajv valida as respostas com JSON Schema.

| Suíte | Customers | Orders |
| --- | --- | --- |
| Health check | Lista clientes com autenticação | Lista pedidos com autenticação |
| Contrato | Valida identificação, contato, endereço e datas | Valida vínculos, quantidades, valores e datas |
| Aceitação | Cadastra e localiza o cliente pelo e-mail | Confere o novo pedido no histórico do comprador |
| Funcionais | Altera telefone, recusa nome numérico e consulta ID inexistente | Altera quantidade e total, recusa quantidade fracionária e consulta ID inexistente |

Os contratos cobrem detalhes e listas. A validação usa o esquema das respostas REST. Não requer Pact Broker. Os testes criam dados temporários e removem os registros após o uso. Execute apenas em banco local de desenvolvimento.

## Rodar com o servidor já disponível

Use Node.js 22 ou 24. Na raiz deste projeto, execute:

```sh
npm ci
npm test
```

O padrão é http://127.0.0.1:3000/api com a conta de demonstração do seed. Para usar outra porta, defina API_URL incluindo /api. API_USER e API_PASSWORD permitem substituir os dados de login pelo ambiente. Não salve senhas no Git.

Cada grupo também pode ser executado separadamente com `npm run health`, `npm run contrato`, `npm run aceitacao` ou `npm run funcionais`.

## Preparar uma instância local

Em outro terminal com Git, npm e Docker Compose, execute os comandos abaixo em uma pasta separada. Use uma instalação limpa e mantenha o servidor aberto.

```sh
git clone https://github.com/EBAC-QE/ebac-demo-store-server.git server
cd server
git checkout 05168f414a90fcbc93b81a5879aff0a9f5a7253a
docker compose -f docker-compose.db.yml up -d
npm install --legacy-peer-deps --ignore-scripts --no-save bcrypt@6
npm run prisma:generate
npm run db:migrate-up
node -r ts-node/register/transpile-only scripts/seed.ts
node -r ts-node/register/transpile-only src/main.ts
```
