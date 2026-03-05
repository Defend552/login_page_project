import { FormProvider, useForm } from "react-hook-form";
import { CreateUserFormDefault, CreateUserFormType, LoginTypes } from "../Types/LoginTypes";
import { Button } from "@/Components/ui/button";
import { InputForm } from "@/Components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/Components/ui/card";
import { Link } from "react-router-dom";
import { validatePasswordComplexity } from "../Helpers/LoginHelper";
import { zodResolver } from "@hookform/resolvers/zod";
import { CreateUserSchema } from "../Types/ZodValidation";

export default function CreateUser() {
  const methods = useForm<CreateUserFormType>({
    defaultValues: CreateUserFormDefault,
    resolver: zodResolver(CreateUserSchema),
    mode: "onTouched",
  });
  const validation_message = validatePasswordComplexity(methods.watch("password"));

  return (
    <FormProvider {...methods}>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-xl text-center">Sign Up for ...</CardTitle>
          <CardDescription className="text-center">Create a free account</CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            <div className="flex flex-col gap-6">
              <InputForm id="user_name" type="text" label="Username" name="user_name" required />
              <InputForm id="email" type="email" label="Email" name="email" placeholder="m@example.com" required />
              <div className="flex flex-col">
                <InputForm
                  id="password"
                  type="password"
                  label="Password"
                  name="password"
                  required
                  errorMessage={validation_message}
                />
              </div>
              <InputForm
                id="confirm_password"
                type="password"
                name="confirm_password"
                label="Confirm Password"
                required
                errorMessage={"Please make sure your passwords match"}
              />
              <Button type="submit" className="w-full" disabled={!methods.formState.isValid}>
                Create Account
              </Button>
            </div>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <div className="after:border-border relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t w-full">
            <span className="bg-card text-muted-foreground relative z-10 px-2">Or continue with</span>
          </div>
          <Button variant="outline" className="w-full">
            Sign Up with Google
          </Button>
          <div className="text-sm m-3">
            Already have an account?{" "}
            <Link to={`/${LoginTypes.Login}`} className="text-sm underline underline-offset-4 text-teal-600">
              Sign In
            </Link>
          </div>
        </CardFooter>
      </Card>
    </FormProvider>
  );
}
