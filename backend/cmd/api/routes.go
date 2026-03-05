package main

import (
	"net/http"

	"github.com/go-chi/chi"
	"github.com/go-chi/chi/middleware"
	"github.com/go-chi/cors"
)

func (app *application) Routes() http.Handler {
	r := chi.NewRouter()

	r.Use(cors.Handler(cors.Options{
		AllowedOrigins:   []string{"http://localhost:1234"},
		AllowedMethods:   []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowedHeaders:   []string{"Content-Type", "Authorization"},
		AllowCredentials: true,
	}))

	r.Use(middleware.Logger)

	r.Post("/createuseraccount", app.CreateUserAccount)
	r.Post("/resetpassword", app.ResetPassword)
	r.Post("/updatepassword", app.UpdatePassword)
	r.Post("/login", app.Login)
	r.Post("/test", app.Test)
	r.Get("/viewcache", app.ViewCache)
	r.Get("/getusers", app.GetUsers)
	r.Get("/getuser", app.GetUserByUserName)

	return r
}
