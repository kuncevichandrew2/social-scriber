.PHONY: dev build test lint clean install docker-up docker-down deploy

# --- Development ---
install:
	npm install
	cd apps/api && pip install -e ".[dev]"

dev:
	docker compose up -d postgres redis qdrant
	npx turbo run dev

build:
	npx turbo run build

# --- Quality ---
lint:
	npx turbo run lint
	cd apps/api && ruff check .

type-check:
	npx turbo run type-check
	cd apps/api && mypy .

test:
	npx turbo run test
	cd apps/api && pytest

# --- Docker ---
docker-up:
	docker compose up -d

docker-down:
	docker compose down

docker-build:
	docker compose build

# --- Database ---
db-migrate:
	cd apps/api && alembic upgrade head

db-revision:
	cd apps/api && alembic revision --autogenerate -m "$(msg)"

# --- Deployment ---
deploy:
	fly deploy --config apps/api/fly.toml --app socialscribe-api
	fly deploy --config apps/web/fly.toml --app socialscribe-web

# --- Cleanup ---
clean:
	npx turbo run clean
	find . -type d -name __pycache__ -exec rm -rf {} + 2>/dev/null || true
	find . -type d -name .pytest_cache -exec rm -rf {} + 2>/dev/null || true
