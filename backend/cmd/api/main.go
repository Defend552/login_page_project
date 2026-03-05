package main

import (
	"fmt"
	"log"
	"login-page-project/backend/internal/cache"
	"login-page-project/backend/internal/config"
	"login-page-project/backend/internal/db"
	"net/http"
	"os"
	"runtime/debug"
	"time"
)

func main() {
	logger := log.New(os.Stdout, "", log.LstdFlags|log.Llongfile)

	err := run(logger)
	if err != nil {
		trace := debug.Stack()
		logger.Fatal(err, trace)
	}
}

type application struct {
	db    *db.DB
	repos *repositories.Repositories
	cache *cache.Cache
}

func run(logger *log.Logger) error {
	cfg := config.New(".env")

	db := db.New()
	defer db.Conn.Close()

	repos := repositories.NewRepositories(db.Conn)

	cache := cache.NewCache(30 * time.Minute)

	app := &application{
		db:    db,
		repos: repos,
		cache: cache,
	}

	log.Printf("Server started on port %d", cfg.Port)
	if err := http.ListenAndServe(fmt.Sprintf(":%d", 8000), app.Routes()); err != nil {
		panic(err)
	}

	return nil
}
