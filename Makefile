PNPM  ?= pnpm
IMAGE ?= primer-lab
PORT  ?= 8080

.DEFAULT_GOAL := help

.PHONY: help install setup hooks dev build preview \
        typecheck lint lint-fix format format-check arch-check docs-check design-lint check \
        content content-test content-lint test test-watch coverage e2e-install e2e ci \
        docker-build docker-run clean distclean

##@ Start

help: ## Show this help
	@awk 'BEGIN {FS = ":.*## "; printf "Usage: make <target>\n"} \
		/^##@ / {printf "\n%s\n", substr($$0, 5)} \
		/^[a-zA-Z0-9_-]+:.*## / {printf "  %-14s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

install: ## Install exact dependencies from the lockfile
	$(PNPM) install --frozen-lockfile

setup: install hooks ## Install dependencies and git hooks

hooks: ## Install git hooks (needs a git repository)
	$(PNPM) exec lefthook install

##@ Develop

dev: ## Start the dev server
	$(PNPM) run dev

build: ## Build the static site into dist/
	$(PNPM) run build

preview: build ## Serve the production build locally
	$(PNPM) run preview

##@ Quality

typecheck: ## Type check Svelte and TypeScript
	$(PNPM) run typecheck

lint: ## Lint with ESLint
	$(PNPM) run lint

lint-fix: ## Fix lint problems where possible
	$(PNPM) run lint:fix

format: ## Format every file
	$(PNPM) run format

format-check: ## Check formatting
	$(PNPM) run format:check

arch-check: ## Check vertical slice import boundaries
	$(PNPM) run arch:check

docs-check: ## Check that design docs match the components
	$(PNPM) run docs:check

design-lint: ## Lint DESIGN.md tokens and structure
	$(PNPM) run design:lint

check: format-check lint typecheck arch-check docs-check design-lint content-test ## Run every static check

##@ Content

content: ## Regenerate content JSON from the English primer sources
	$(PNPM) run content

content-test: ## Check generated content covers the source material
	$(PNPM) run content:test

content-lint: ## Check links, figures and credits in generated content
	$(PNPM) run content:lint

##@ Test

test: ## Run unit and component tests
	$(PNPM) run test

test-watch: ## Run tests in watch mode
	$(PNPM) run test:watch

coverage: ## Run tests with a coverage report
	$(PNPM) run coverage

e2e-install: ## Download the browser used by end to end tests
	$(PNPM) exec playwright install --with-deps chromium

e2e: ## Run end to end and accessibility tests in a browser
	$(PNPM) run e2e

ci: install check coverage build ## Everything CI runs, except browser tests

##@ Ship

docker-build: ## Build the production container image
	docker build -t $(IMAGE) .

docker-run: docker-build ## Run the container on http://localhost:$(PORT)
	docker run --rm -p $(PORT):8080 $(IMAGE)

##@ Clean

clean: ## Remove build and test output
	rm -rf dist coverage playwright-report test-results

distclean: clean ## Also remove installed dependencies
	rm -rf node_modules
