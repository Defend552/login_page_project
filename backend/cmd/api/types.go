package main

type InsertUser struct {
	FirstName string `json:"first_name,omitempty"`
	LastName  string `json:"last_name,omitempty"`
	Email     string `json:"email,omitempty"`
	Username  string `json:"username,omitempty"`
	Password  string `json:"password,omitempty"`
}
type Login struct {
	Username string `json:"username,omitempty"`
	Password string `json:"password,omitempty"`
}
