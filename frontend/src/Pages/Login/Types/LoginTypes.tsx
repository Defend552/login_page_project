export enum LoginTypes {
  Login = "login",
  Reset = "reset",
  Create = "create",
}

export enum ForgotPasswordStages {
  UserName = "username",
  Validate = "onetimepass",
  Reset = "updatepass",
}

export interface UserLoginFormType {
  email: string;
  password: string;
  remember_me: boolean;
}

export const UserLoginFormDefaults = {
  email: "",
  password: "",
  remember_me: false,
};

export interface ResetPasswordFormType {
  user_name: string;
  validation_code: string;
  password: string;
  confirm_password: string;
}

export const ResetPasswordFormDefaults = {
  user_name: "",
  validation_code: "",
  password: "",
  confirm_password: "",
};

export interface CreateUserFormType {
  user_name: string;
  email: string;
  password: string;
  confirm_password: string;
}

export const CreateUserFormDefault = {
  user_name: "",
  email: "",
  password: "",
  confirm_password: "",
};
