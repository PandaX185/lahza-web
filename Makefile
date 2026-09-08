.DEFAULT_GOAL := help

.PHONY: help
help: ## Show available targets
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-16s\033[0m %s\n", $$1, $$2}'

.PHONY: install
install: ## Install dependencies (frozen lockfile)
	pnpm install --frozen-lockfile

.PHONY: dev
dev: ## Start the development server (hot reload, live :3000)
	pnpm dev

.PHONY: build
build: ## Build the production bundle
	pnpm build

.PHONY: start
start: ## Serve the production build (run `make build` first; live :3000)
	pnpm start

.PHONY: lint
lint: ## Lint all source files
	pnpm lint

.PHONY: lint-fix
lint-fix: ## Autofix lint issues
	pnpm lint:fix

.PHONY: typecheck
typecheck: ## Type-check the whole project (tsc --noEmit)
	pnpm typecheck

.PHONY: fmt
fmt: ## Format all files with Prettier
	pnpm format

.PHONY: fmt-check
fmt-check: ## Verify formatting is clean
	pnpm format:check

.PHONY: test
test: ## Run the unit test suite once
	pnpm test

.PHONY: test-watch
test-watch: ## Run tests in watch mode
	pnpm test:watch

.PHONY: ci
ci: fmt-check typecheck lint test build ## All checks, in CI order (fail fast)

.PHONY: clean
clean: ## Remove build artifacts
	rm -rf .next coverage