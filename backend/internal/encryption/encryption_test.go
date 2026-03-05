package encryption

import (
	"login-page-project/backend/internal/utils"
	"testing"

	"github.com/stretchr/testify/require"
)

func TestGenerateHashedString(t *testing.T) {
	v := "testing"
	res, err := GenerateHashedString(v)
	require.NoError(t, err)
	utils.PrettyPrint(res)
}

func TestCompareHashedValueString(t *testing.T) {
	v := "testing"
	hashedValue, err := GenerateHashedString(v)
	require.NoError(t, err)

	compare := ComparedHashedValues(*hashedValue, v)

	utils.PrettyPrint(compare)
}

func TestGenerateTemporaryCode(t *testing.T) {
	res := GenerateTemporaryCode()
	require.NoError(t, nil)
	utils.PrettyPrint(res)
}
