# CineShop API (backend)

API REST simulada com dados em JSON. Node.js + Express, programação orientada a objetos.

## Como executar
```bash
cd backend
npm install
npm start          # http://localhost:3000/api
```
Usuários de teste (senha **123456**): `ana@cineshop.com` e `carla@cineshop.com` (compradoras), `bruno@cineshop.com` e `diego@cineshop.com` (vendedores).
Para regenerar os usuários: `npm run seed:usuarios`.

## Estrutura
```
backend/
├── server.js                 # inicia o Express e registra as rotas
├── scripts/gerarUsuarios.js  # gera usuarios.json com senha em hash
└── src/
    ├── models/               # classes OO: Usuario, Filme, Produto, Pedido, ItemPedido, Mensagem
    ├── repositories/         # acesso aos dados (CRUD genérico sobre JSON)
    ├── controllers/          # regras de cada funcionalidade
    ├── routes/               # mapeamento URL -> controller
    ├── middlewares/          # autenticação (token) e tratamento de erros
    ├── database/jsonDb.js    # leitura/escrita dos arquivos JSON
    ├── utils/                # hash de senha (scrypt) e ErroHttp
    └── data/*.json           # dados estáticos
```
Fluxo de uma requisição: **rota → (middleware de auth) → controller → repositório → JSON**.

## Autenticação
`POST /api/auth/login` devolve um `token`. Envie nos demais pedidos: `Authorization: Bearer <token>`.
Sessões ficam em memória: reiniciar o servidor exige novo login.

## Rotas
| Método | Rota | Acesso | Descrição |
|---|---|---|---|
| POST | /api/auth/cadastro | público | Cadastro (nome, email, senha, tipo) |
| POST | /api/auth/login | público | Login |
| POST | /api/auth/logout | logado | Logout |
| GET | /api/auth/perfil | logado | Dados do usuário logado |
| GET | /api/categorias?escopo=cine\|shop | público | Categorias |
| GET | /api/filmes?busca=&tipo=&categoriaId=&ordem= | público | Catálogo com busca e filtros |
| GET | /api/filmes/:id | público | Detalhe |
| GET | /api/produtos?busca=&categoriaId=&precoMin=&precoMax=&ordem= | público | Produtos com busca e filtros |
| GET | /api/produtos/:id | público | Detalhe |
| GET | /api/produtos/meus | vendedor | Meus produtos (com alerta de estoque ≤ 5) |
| POST | /api/produtos | vendedor | Criar produto |
| PUT | /api/produtos/:id | vendedor (dono) | Editar produto/estoque |
| DELETE | /api/produtos/:id | vendedor (dono) | Remover produto |
| GET / POST | /api/favoritos | logado | Listar / adicionar (`tipo`: filme\|produto, `itemId`) |
| DELETE | /api/favoritos/:id | logado | Remover favorito |
| GET | /api/carrinho | logado | Ver carrinho e total |
| POST | /api/carrinho/itens | logado | Adicionar (`produtoId`, `quantidade`) |
| DELETE | /api/carrinho/itens/:produtoId | logado | Remover item |
| DELETE | /api/carrinho | logado | Esvaziar |
| POST | /api/pedidos | logado | Simular pedido a partir do carrinho (baixa estoque) |
| GET | /api/pedidos | logado | Meus pedidos |
| GET | /api/pedidos/vendas | vendedor | Vendas dos meus produtos |
| POST | /api/mensagens | logado | Enviar mensagem (`destinatarioId`, `texto`) |
| GET | /api/mensagens/:usuarioId | logado | Conversa com outro usuário |

## Consumindo no frontend
```js
const API = 'http://localhost:3000/api';
const { token } = await (await fetch(`${API}/auth/login`, {
  method: 'POST', headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email: 'ana@cineshop.com', senha: '123456' })
})).json();
const produtos = await (await fetch(`${API}/produtos?busca=caneca`)).json();
await fetch(`${API}/carrinho/itens`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
  body: JSON.stringify({ produtoId: 1, quantidade: 1 })
});
```