# CineShop — API Backend

API REST desenvolvida com Node.js, Express e MySQL. A autenticação utiliza sessões HTTP com cookies, compatível com `src/api.js` do frontend Vue.

## Requisitos
- Node.js 20 ou superior
- MySQL 8 ou compatível
- Banco criado pelo script `Cineshop.sql` do projeto

> **Atenção:** o SQL contém comandos `DROP DATABASE`. Faça backup antes de executá-lo novamente, pois eles apagam o banco existente.

## Instalação
```bash
cd backend
npm install
```
Copie `.env.example` para `.env` e configure as credenciais do MySQL e `SESSION_SECRET`.

## Execução
```bash
npm start
```
Em desenvolvimento, `npm run dev` reinicia o servidor quando os arquivos mudam.

O frontend deve usar `VITE_API_URL=http://localhost:3000` e enviar cookies com `credentials: 'include'`. O CORS usa `FRONTEND_URL`.

## Rotas principais
| Método | Rota | Acesso | Finalidade |
|---|---|---|---|
| POST | `/api/auth/register` | Público | Cadastro |
| POST | `/api/auth/login` | Público | Login |
| GET | `/api/auth/me` | Público | Consulta sessão atual |
| POST | `/api/auth/logout` | Logado | Encerrar sessão |
| GET | `/api/filmes` | Público | Listar filmes e séries |
| GET | `/api/filmes/:id` | Público | Detalhar conteúdo |
| GET | `/api/produtos` | Público | Listar e filtrar produtos |
| GET | `/api/produtos/:id` | Público | Detalhar produto |
| GET | `/api/produtos/meus` | Vendedor | Listar produtos da própria loja |
| POST | `/api/produtos` | Vendedor | Cadastrar produto |
| PUT | `/api/produtos/:id` | Dono do produto | Atualizar produto |
| DELETE | `/api/produtos/:id` | Dono do produto | Remover produto |
| GET | `/api/vendedor/vendas` | Vendedor | Relatório de vendas |
| GET | `/api/favoritos` | Logado | Consultar favoritos |
| PUT | `/api/favoritos/:tipo/:id` | Logado | Adicionar favorito (`produto` ou `conteudo`) |
| DELETE | `/api/favoritos/:tipo/:id` | Logado | Remover favorito |
| POST | `/api/pedidos` | Usuário comum | Finalizar pedido simulado |
| GET | `/api/pedidos` | Usuário comum | Consultar pedidos |
| GET | `/api/mensagens/conversas` | Logado | Listar conversas |
| GET | `/api/mensagens/:idOutro` | Logado | Consultar conversa |
| POST | `/api/mensagens/:idOutro` | Logado | Enviar mensagem |

## Formato dos dados
- Conteúdo retorna `id`, `nome`, `titulo`, `imagem`, `lancamento`, `tipo`, `genero`, sinopse e informações de filme/série.
- Produto retorna `id`, `nome`, `titulo`, `imagem`, `preco`, `precoFinal`, `desconto`, `estoque`, `categoria` e `categorias`.
- Para cadastrar produto, envie `nome` (ou `titulo`), `preco`, `estoque` e opcionalmente `descricao`, `imagem`, `desconto` e `categoriaIds` (IDs de `categoria_produto`). O vendedor é identificado pela sessão; não envie `vendedor_id` pelo cliente.

## Testes manuais
Com o backend ligado, abra `http://localhost:3000/` para verificar a API e `http://localhost:3000/teste-banco` para testar a conexão MySQL. Para consultar o catálogo: `GET http://localhost:3000/api/filmes` e `GET http://localhost:3000/api/produtos`.

## Programação orientada a objetos
As classes em `models/` representam entidades do domínio e concentram a transformação dos registros do banco em objetos utilizados nas respostas da API.

## Segurança
Não publique `.env`, senhas ou credenciais. Em produção, configure armazenamento persistente de sessões, HTTPS e `cookie.secure=true`.