package encryption

import (
	"fmt"
	"math/rand"
	"time"

	"golang.org/x/crypto/bcrypt"
)

func GenerateHashedString(input string) (*string, error) {
	hashedValue, err := bcrypt.GenerateFromPassword([]byte(input), bcrypt.DefaultCost)
	if err != nil {
		return nil, err
	}

	res := string(hashedValue)
	return &res, nil
}

func ComparedHashedValues(storedValue, input string) bool {
	err := bcrypt.CompareHashAndPassword([]byte(storedValue), []byte(input))
	if err != nil {
		fmt.Println(err)
		return false
	}
	return true
}

func GenerateTemporaryCode() string {
	const charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789"
	const length = 6

	seed := time.Now().UnixNano()
	rand.Seed(seed)

	password := make([]byte, length)
	for i := range password {
		password[i] = charset[rand.Intn(len(charset))]
	}

	return string(password)
}
