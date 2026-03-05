import { ForgotPasswordStages, LoginTypes, ResetPasswordFormType } from "../Types/LoginTypes";
import { FormProvider, useForm } from "react-hook-form";
import { Button } from "@/Components/ui/button";
import { Input } from "@/Components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/Components/ui/card";
import { Link, useParams } from "react-router-dom";
import useLogin from "../Hooks/useLogin";

export default function ResetPassword() {
  const { stage } = useParams();
  const methods = useForm<ResetPasswordFormType>();

  const { handleCheckUsername, handleCheckValidation, handleUpdatePassword } = useLogin();

  return (
    <FormProvider {...methods}>
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="text-xl">Reset Password</CardTitle>
          <CardDescription className="text-center">extra details</CardDescription>
        </CardHeader>
        <CardContent>
          <form>
            {stage === ForgotPasswordStages.UserName && (
              <>
                <Input
                  id="user_name"
                  placeholder="Enter Username"
                  onChange={(e) => methods.setValue("user_name", e.target.value)}
                />
                <Button onClick={handleCheckUsername}>Send Email With Validation Code</Button>
              </>
            )}
            {stage === ForgotPasswordStages.Validate && (
              <>
                <Input
                  id="validation_code"
                  placeholder="Enter One Time Use Code"
                  onChange={(e) => methods.setValue("validation_code", e.target.value)}
                />
                <Button onClick={handleCheckValidation}>Confirm Validation Code</Button>
              </>
            )}
            {stage === ForgotPasswordStages.Reset && (
              <>
                <Input
                  id="password"
                  placeholder="Enter New Password"
                  onChange={(e) => methods.setValue("password", e.target.value)}
                />
                <Input
                  id="confirm_password"
                  placeholder="Re-Enter New Password"
                  onChange={(e) => methods.setValue("confirm_password", e.target.value)}
                />
                <Button onClick={handleUpdatePassword}>Reset Password</Button>
              </>
            )}
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <div className="text-sm m-3">
            <Link to={`/${LoginTypes.Login}`} className="text-sm underline underline-offset-4 text-teal-600">
              Back to Sign In
            </Link>
          </div>
        </CardFooter>
      </Card>
    </FormProvider>
  );
}
