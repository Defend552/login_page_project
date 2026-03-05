package db

import (
	"database/sql"
	_ "github.com/mattn/go-sqlite3"
	"log"
	"os"
)

type DB struct {
	Conn *sql.DB
}

func New() *DB {
	db, err := sql.Open("sqlite3", "./sqlite-database.db")
	if err != nil {
		CreateDBFile()
	}

	return &DB{Conn: db}
}

func CreateDBFile() {
	file, err := os.Create("sqlite-database.db")
	if err != nil {
		log.Fatal(err.Error())
	}

	file.Close()
	log.Println("sqlite-database.db created")
}

func RemoveDBFile() {
	os.Remove("sqlite-database.db")
}
