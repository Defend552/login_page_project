package main

import (
	"login-page-project/backend/internal/encryption"
	"time"
)

func (app *application) MapInsertUserToUsers(inputs InsertUser) (*model.Users, error) {
	now := time.Now().UTC()
	formattedTime := now.Format("2006-01-02 15:04:05")

	hashedPassword, err := encryption.GenerateHashedString(inputs.Password)
	if err != nil {
		return nil, err
	}

	user := model.Users{
		FirstName:   inputs.FirstName,
		LastName:    inputs.LastName,
		Email:       inputs.Email,
		Username:    inputs.Username,
		Password:    *hashedPassword,
		CreatedDate: formattedTime,
		UpdatedDate: formattedTime,
	}
	return &user, nil
}

func (app *application) MapLoginToLogin(inputs Login) users.Login {
	user := users.Login{
		Username: inputs.Username,
		Password: inputs.Password,
	}
	return user
}
