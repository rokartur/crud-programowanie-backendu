# Todo CRUD API

## Tech Stack

- **Runtime**: Bun
- **Framework**: ElysiaJS
- **ORM**: Drizzle ORM
- **Database**: PostgreSQL
- **Containerization**: Docker Compose
- **Testing**: bun:test
- **Documentation**: Swagger/OpenAPI
- **Rate Limiting**: elysia-rate-limit (100 req/min)


## Project Structure

```
├── docker-compose.yml      # PostgreSQL container
├── drizzle.config.ts       # Drizzle Kit configuration
├── src/
│   ├── index.ts            # Application entry point
│   ├── db/
│   │   ├── index.ts        # Database connection
│   │   └── schema.ts       # Table definitions
│   ├── routes/
│   │   └── todos.ts        # CRUD endpoints
│   └── tests/
│       └── todos.test.ts   # Integration tests
└── drizzle/                # Generated migrations
```

## Data Model

### Todo

| Field       | Type      | Description                      |
|-------------|-----------|----------------------------------|
| id          | serial    | Primary key, auto-increment      |
| title       | text      | Todo title (1-200 chars)         |
| completed   | boolean   | Completion status (default: false)|
| createdAt   | timestamp | Creation timestamp               |
| updatedAt   | timestamp | Last update timestamp (nullable) |

## API Endpoints

| Method | Endpoint     | Description          |
|--------|--------------|----------------------|
| GET    | /todos       | List all todos       |
| GET    | /todos/:id   | Get todo by ID       |
| POST   | /todos       | Create new todo      |
| PUT    | /todos/:id   | Update todo          |
| DELETE | /todos/:id   | Delete todo          |

### Request/Response Examples

**Create Todo**
```bash
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries"}'
```

Response (201):
```json
{
  "id": 1,
  "title": "Buy groceries",
  "completed": false,
  "createdAt": "2026-01-05T16:00:00.000Z",
  "updatedAt": null
}
```

**Update Todo**
```bash
curl -X PUT http://localhost:3000/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"title": "Buy groceries", "completed": true}'
```

## Setup

### Prerequisites
- Docker & Docker Compose

### Running with Docker

```bash
# Start all services (API + PostgreSQL)
docker compose up -d --build

# Apply database migrations
docker compose exec api bun run db:push

# View logs
docker compose logs -f api
```

The API will be available at http://localhost:3000

### Local Development

```bash
# Install Bun (https://bun.sh)
curl -fsSL https://bun.sh/install | bash

# Install dependencies
bun install

# Start PostgreSQL only
docker compose up -d postgres

# Push schema to database
bun run db:push

# Start development server
bun run dev
```

### Available Scripts

| Script          | Description                    |
|-----------------|--------------------------------|
| `bun run dev`   | Start dev server with hot reload |
| `bun run start` | Start production server        |
| `bun run db:generate` | Generate migrations       |
| `bun run db:push`     | Push schema to database   |
| `bun run db:studio`   | Open Drizzle Studio       |
| `bun test`            | Run tests                 |

## API Documentation

Swagger UI available at: http://localhost:3000/swagger

## Error Handling

| Status | Description           |
|--------|-----------------------|
| 400    | Invalid request data  |
| 404    | Resource not found    |
| 422    | Validation error      |
| 429    | Rate limit exceeded   |
| 500    | Internal server error |

## Testing

```bash
# Start database first
docker compose up -d
bun run db:push

# Run tests
bun test
```