package utils

import (
	"encoding/json"
	"fmt"
	"os"
)

func PrettyPrint(v interface{}) error {
	b, err := json.MarshalIndent(v, "", " ")
	if err != nil {
		return err
	}

	fmt.Println(string(b))
	return nil
}

func PrettyPrintF(v interface{}, format string, args ...interface{}) error {
	//Marshal the value into an indented JSON
	b, err := json.MarshalIndent(v, "", "")
	if err != nil {
		return err
	}

	additionalText := fmt.Sprintf(format, args...)
	fmt.Fprint(os.Stdout, additionalText)

	fmt.Println(string(b))
	return nil
}
