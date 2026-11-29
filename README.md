# UniFECAF Flix — API de Filmes

Projeto acadêmico de API REST em Node.js, Express, Prisma ORM e MySQL, organizado no padrão MVC.

## 1. Pré-requisitos

- Node.js (versão LTS recomendada)
- MySQL em execução
- Postman (para testar os endpoints)

## 2. Configuração do banco

1. Abra o MySQL Workbench ou outro cliente MySQL.
2. Execute todo o conteúdo do arquivo `database.sql`.
3. O script cria o banco `unifecaf_flix`, a tabela `filmes` e insere seis registros de exemplo.

O script SQL foi elaborado para este projeto porque não foi disponibilizado um script SQL pelo enunciado recebido. Se o professor fornecer um script oficial, utilize-o e ajuste `prisma/schema.prisma` para refletir a estrutura oficial.

## 3. Instalação e execução

Na pasta do projeto, execute:

```bash
npm install
```

Crie uma cópia de `.env.example` com o nome `.env` e configure a conexão com o seu MySQL:

```env
DATABASE_URL="mysql://USUARIO:SENHA@localhost:3306/unifecaf_flix"
PORT=3000
```

Depois execute:

```bash
npx prisma generate
npm run dev
```

A API ficará disponível em `http://localhost:3000`.

## 4. Endpoints obrigatórios

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/v1/controle-filmes/filme` | Lista todos os filmes |
| GET | `/v1/controle-filmes/filme/:id` | Busca um filme pelo ID |
| GET | `/v1/controle-filmes/filtro/filme?nome=xxx` | Pesquisa no nome ou na sinopse |

Exemplos:

- `GET http://localhost:3000/v1/controle-filmes/filme`
- `GET http://localhost:3000/v1/controle-filmes/filme/1`
- `GET http://localhost:3000/v1/controle-filmes/filtro/filme?nome=sonhos`

## 5. Códigos HTTP

- `200`: consulta realizada com sucesso.
- `400`: parâmetro inválido ou ausente.
- `404`: filme ou rota não encontrada.
- `500`: erro interno inesperado.

## 6. Organização MVC

- **Model:** `src/models/filmeModel.js` — realiza as consultas no banco por meio do Prisma.
- **View:** respostas JSON enviadas pela API.
- **Controller:** `src/controllers/filmeController.js` — valida os parâmetros, chama o Model e define a resposta HTTP.
- **Routes:** `src/routes/filmeRoutes.js` — associa URLs e métodos HTTP aos Controllers.

## 7. Testes com Postman

Importe `postman/UniFECAF-Flix.postman_collection.json` no Postman. Inicie a API e execute cada requisição. Registre capturas de tela das respostas para inserir no relatório e no material de entrega.

## Observação acadêmica

O projeto é uma implementação-base. Execute-o no seu ambiente, valide a conexão com seu MySQL e faça as capturas reais do Postman. Não apresente capturas simuladas como se fossem testes executados.
