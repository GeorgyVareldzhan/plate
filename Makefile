PYTHON ?= python3
PORT   ?= 8080

# IDEs run make without the shell profile, so Node from nvm is not on PATH: add nvm's default version
NVM_NODE_BIN := $(shell bash -c '. "$$HOME/.nvm/nvm.sh" >/dev/null 2>&1 && node=$$(nvm which default 2>/dev/null) && dirname "$$node"' 2>/dev/null)
ifneq ($(NVM_NODE_BIN),)
export PATH := $(NVM_NODE_BIN):$(PATH)
endif

.DEFAULT_GOAL := help
.PHONY: help install dev lan preview icons catalog

help: ## List commands
	@grep -E '^[a-z-]+:.*?## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "} {printf "  make %-8s %s\n", $$1, $$2}'

install: ## Install dependencies (needs Node 20.19+ or 22.12+)
	npm ci

dev: ## Run the dev server at http://localhost:8080 (other port: PORT=9000); no service worker
	npx vite --port $(PORT)

lan: ## Expose the dev server to a phone on the local network (offline mode will not work — HTTPS is required)
	npx vite --port $(PORT) --host

preview: ## Build and serve the production version (with the service worker) at http://localhost:8080
	npm run build && npx vite preview --port $(PORT)

icons: ## Regenerate icons (requires Pillow)
	$(PYTHON) tools/icons.py public/icons

catalog: ## Upload new products from scripts/seed.js to Firestore (needs "firebase login"; never overwrites existing ones)
	firebase projects:list >/dev/null && node scripts/upload-catalog.mjs
