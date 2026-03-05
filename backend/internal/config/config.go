package config

import (
	"log"
	"login-page-project/backend/internal/env"

	"github.com/joho/godotenv"
)

type Config struct {
	Port int
}

func New(path string) *Config {
	err := godotenv.Load(path)
	if err != nil {
		log.Println("File .env not found, reading configuration from ENV")
	}

	var config Config
	if config, err = loadConfig(path); err != nil {
		log.Fatalf("Error loading config: %v", err)
	}

	return &config
}

func loadConfig(path string) (config Config, err error) {
	cfg := Config{
		Port: env.GetInt("PORT", 8000),
	}
	return cfg, nil
}
