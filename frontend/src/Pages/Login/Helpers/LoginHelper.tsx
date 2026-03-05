import CreateUser from "../Components/CreateUser";
import ResetPassword from "../Components/ResetPassword";
import UserLogin from "../Components/UserLogin";
import { LoginTypes } from "../Types/LoginTypes";

export function getLoginComponent(mode: string | undefined) {
  switch (mode) {
    case LoginTypes.Reset:
      return <ResetPassword />;
    case LoginTypes.Create:
      return <CreateUser />;
    default:
      return <UserLogin />;
  }
}

export function validatePasswordComplexity(password: string) {
  const messages: string[] = [];
  if (!password) {
    return messages;
  }

  if (password.length < 8) {
    messages.push("Must be at least 8 characters.");
  }

  if (!/[A-Z]/.test(password)) {
    messages.push("Must include at least one uppercase letter.");
  }

  if (!/[a-z]/.test(password)) {
    messages.push("Must include at least one lowercase letter.");
  }

  if (!/[0-9]/.test(password)) {
    messages.push("Must include at least one number.");
  }

  if (!/[^A-Za-z0-9]/.test(password)) {
    messages.push("Must include at least one special character.");
  }
  return messages;
}
