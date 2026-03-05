package email

import (
	"login-page-project/backend/internal/utils"
	"testing"

	"github.com/stretchr/testify/require"
)

func TestGenerateHashedString(t *testing.T) {
	from_email := "samiam5588@gmail.com"
	to_email := "samiam5588@gmail.com"
	passcode := "123456"
	err := EmailResetPasswordLink(from_email, to_email, passcode)
	require.NoError(t, err)

	utils.PrettyPrint("Email Sent")
}
