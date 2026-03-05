package email

import "gopkg.in/gomail.v2"

func EmailResetPasswordLink(from_email, to_email, passcode string) error {

	m := gomail.NewMessage()

	m.SetHeader("From", from_email)
	m.SetHeader("To", to_email)
	m.SetHeader("Subject", "Password Reset Requests")
	m.SetHeader("text/html", from_email)

	d := gomail.NewDialer("smtp.gmail.com", 587, "samiam5588@gmail.com", "yvrs faek bvgf kjax")

	err := d.DialAndSend(m)

	if err != nil {
		return err
	}

	return nil
}
