import { ForgotPasswordStages, LoginTypes, UserLoginFormDefaults, type UserLoginFormType } from "../Types/LoginTypes";
import { FormProvider, useForm } from "react-hook-form";
import { CheckboxForm } from "@/Components/ui/checkbox";
import { InputForm } from "@/Components/ui/input";
import { Button } from "@/Components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/Components/ui/card";
import { Link } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserLoginSchema } from "../Types/ZodValidation";

export default function UserLogin() {
  const methods = useForm<UserLoginFormType>({
    defaultValues: UserLoginFormDefaults,
    resolver: zodResolver(UserLoginSchema),
    mode: "onTouched",
  });

  console.log(methods.watch());
  return (
    <FormProvider {...methods}>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-xl text-center">Welcome Back</CardTitle>
          <CardDescription className="text-center">Login into your account</CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <div className="flex flex-col gap-6">
              <InputForm id="email" type="email" label="Email" name="email" placeholder="m@example.com" required />
              <InputForm id="password" type="password" label="Password" name="password" required />
              <div className="grid gap-2">
                <div className="flex items-center justify-between">
                  <CheckboxForm label="Remember Me" name="remember_me" />
                  <Link
                    to={`${LoginTypes.Reset}/${ForgotPasswordStages.UserName}`}
                    className="text-sm underline underline-offset-4 text-teal-600"
                  >
                    Forgot your password?
                  </Link>
                </div>
              </div>
              <Button type="submit" className="w-full" disabled={!methods.formState.isValid}>
                Login
              </Button>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t w-full">
            <span className="bg-card text-muted-foreground relative z-10 px-2">Or continue with</span>
          </div>
          <Button variant="outline" className="w-full">
            Login with Google
          </Button>
          <div className="text-sm m-3">
            Don't have an account?{" "}
            <Link to={LoginTypes.Create} className="text-sm underline underline-offset-4 text-teal-600">
              Create an Account
            </Link>
          </div>
        </CardFooter>
      </Card>
    </FormProvider>
  );
}
