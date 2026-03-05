# Load env from file
ifneq (,$(wildcard ./.env))
    include .env
    export
endif

# Default target
.PHONY: all
all: build

# Build the application
.PHONY: build
build:
	go build -o $(BUILD_DIR)/$(APP_NAME) $(SRC_DIR)

# Run database migrations
.PHONY: migrations/new
migrations/new:
	go run -tags 'sqlite3' github.com/golang-migrate/migrate/v4/cmd/migrate@latest create -seq -ext=.sql -dir=./assets/migrations ${name}

## migrations/up: apply all up database migrations
.PHONY: migrations/up
migrations/up:
	go run -tags 'sqlite3' github.com/golang-migrate/migrate/v4/cmd/migrate@latest -path=./assets/migrations -database="sqlite3://./sqlite-database.db" up

## migrations/down: apply all down database migrations
.PHONY: migrations/down
migrations/down:
	go run -tags 'sqlite3' github.com/golang-migrate/migrate/v4/cmd/migrate@latest -path=./assets/migrations -database="sqlite3://./sqlite-database.db" down

.PHONY: gen/sql
gen/sql:
	jet -source=sqlite -dsn="sqlite-database.db" -schema=officestonk -path=./internal/repositories/gen



# Start the application with Air
.PHONY: run
run:
	air

# Clean up build artifacts
.PHONY: clean
clean:
	rm -f $(BUILD_DIR)/$(APP_NAME)

# Help
.PHONY: help
help:
	@echo "Makefile for $(APP_NAME)"
	@echo "Available commands:"
	@echo "  make all        - Build the application"
	@echo "  make build      - Build the application"
	@echo "  make migrate    - Run database migrations"
	@echo "  make run        - Start the application with Air"
	@echo "  make clean      - Remove build artifacts"
