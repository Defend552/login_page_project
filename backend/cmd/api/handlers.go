package main

import (
	"encoding/json"
	"fmt"
	"login-page-project/backend/internal/cache"
	"login-page-project/backend/internal/email"
	"login-page-project/backend/internal/encryption"
	"net/http"
	"strconv"
)

func (app *application) Test(w http.ResponseWriter, r *http.Request) {
	w.Write([]byte("Hitting the Test\n"))
	return
}

func (app *application) ViewCache(w http.ResponseWriter, r *http.Request) {
	items := app.cache.ListItems()

	body, err := json.Marshal(items)
	if err != nil {
		http.Error(w, "Error marshalling cache items", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	w.Write(body)
}

func (app *application) CreateUserAccount(w http.ResponseWriter, r *http.Request) {
	fmt.Printf("got /Create User Account request\n")
	ctx := r.Context()
	params := InsertUser{}
	err := json.NewDecoder(r.Body).Decode(&params)
	if err != nil {
		w.Write([]byte("Failed to parse JSON\n"))
		return
	}

	user, err := app.MapInsertUserToUsers(params)
	if err != nil {
		w.Write([]byte("Failed to convert inputs to correct type\n"))
		return
	}

	fmt.Println(user)
	find_users := users.UserFilters{
		Username: user.Username,
		Email:    user.Email,
	}

	check, err := app.repos.Users.GetCheckIfUserExists(ctx, find_users)
	if err != nil {
		w.Write([]byte("Query Failed\n"))
		return
	}

	if check {
		new_user, err := app.repos.Users.InsertUser(ctx, *user)
		if err != nil {
			panic(err)
		}

		fmt.Println(new_user)
		w.Write([]byte("success\n"))
		return
	}

	w.Write([]byte("User Already Exists\n"))

}

func (app *application) Login(w http.ResponseWriter, r *http.Request) {
	ctx := r.Context()
	params := Login{}

	err := json.NewDecoder(r.Body).Decode(&params)
	if err != nil {
		w.Write([]byte("Failed to Decode JSON\n"))
		return
	}

	login_info := app.MapLoginToLogin(params)

	check, err := app.repos.Users.GetValidateLogin(ctx, login_info)
	if err != nil {
		return
	}

	if check {
		w.Write([]byte("Successful Login\n"))
		return
	}

	w.Write([]byte("Incorrect Login Information\n"))
	return
}

func (app *application) ResetPassword(w http.ResponseWriter, r *http.Request) {
	fmt.Printf("got /Reset Password request\n")
	params := r.URL.Query().Get("username")
	ctx := r.Context()

	user, err := app.repos.Users.GetUserByUsername(ctx, params)
	if err != nil {
		w.Write([]byte("No Users with this User Name found\n"))
		return
	}

	passcode := encryption.GenerateTemporaryCode()
	app.cache.Set(user.Email, passcode, cache.CacheActionTypesEnum("Reset Password"))

	err = email.EmailResetPasswordLink("test@gmail.com", user.Email, passcode)
	if err != nil {
		w.Write([]byte("Failed to Send Email"))
		return
	}

	w.Write([]byte("Hitting the Test\n"))
	return
}

func (app *application) UpdatePassword(w http.ResponseWriter, r *http.Request) {
	fmt.Printf("got /Update Password request\n")
	/* ctx := r.Context()
	app.cache.Set("user1@example.com", "ABC123")
	app.cache.Set("user2@example.com", "XYZ789") */

	w.Write([]byte("Hitting the Test\n"))
	return
	/* ctx := r.Context()
	params := InsertUser{}
	err := json.NewDecoder(r.Body).Decode(&params)
	if err != nil {
		return
	}

	user := app.MapInsertUserToUsers(params)

	new_user, err := app.repos.Users.InsertUser(ctx, user)
	if err != nil {
		panic(err)
	}

	fmt.Println(new_user) */
}

func (app *application) GetUsers(w http.ResponseWriter, r *http.Request) {
	fmt.Printf("get /Get Users request\n")

	ctx := r.Context()

	user, err := app.repos.Users.GetUsers(ctx)
	if err != nil {
		w.Write([]byte("No Users found\n"))
		return
	}

	body, err := json.Marshal(user)
	if err != nil {
		fmt.Println("couldnt marshall")
		return
	}

	w.Header().Add("Content-type", "application/json")
	w.Write(body)
}

func (app *application) GetUserByID(w http.ResponseWriter, r *http.Request) {
	fmt.Printf("get /Get User By ID request\n")
	params := r.URL.Query().Get("id")

	ctx := r.Context()

	id, err := strconv.Atoi(params)
	if err != nil {
		w.Write([]byte("Failed to Parse ID\n"))
		return
	}

	user, err := app.repos.Users.GetUserByID(ctx, id)
	if err != nil {
		w.Write([]byte("No Users found\n"))
	}

	body, err := json.Marshal(user)
	if err != nil {
		fmt.Println("couldnt marshall")
		return
	}

	w.Header().Add("Content-type", "application/json")
	w.Write(body)
}

func (app *application) GetUserByUserName(w http.ResponseWriter, r *http.Request) {
	fmt.Printf("get /Get User By Username request\n")
	username := r.URL.Query().Get("username")

	ctx := r.Context()

	user, err := app.repos.Users.GetUserByUsername(ctx, username)
	if err != nil {
		w.Write([]byte("No Users found\n"))
		return
	}

	body, err := json.Marshal(user)
	if err != nil {
		fmt.Println("couldnt marshall")
		return
	}

	w.Header().Add("Content-type", "application/json")
	w.Write(body)
}
