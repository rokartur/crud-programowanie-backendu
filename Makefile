.PHONY: dev start test db-push db-studio build clean

# Development
dev:
	bun run dev

# Production
start:
	bun run start

# Testing
test:
	bun test

# Database
db-push:
	bun run db:push

db-studio:
	bun run db:studio

# Docker
docker-up:
	docker compose up -d

docker-down:
	docker compose down

# Install
install:
	bun install
