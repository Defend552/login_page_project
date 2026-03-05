import { Link, useParams } from "react-router-dom";
import { getLoginComponent } from "./Helpers/LoginHelper";

export default function Login() {
  const { mode } = useParams();

  const screen = getLoginComponent(mode);
  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">{screen}</div>
      <div className="text-muted-foreground  text-center text-xs text-balance">
        By clicking continue, you agree to our{" "}
        <Link to="/" className="text-xs underline underline-offset-4">
          Terms of Service
        </Link>{" "}
        and{" "}
        <Link to="/" className="text-xs underline underline-offset-4">
          Privacy Policy
        </Link>
        .
      </div>
    </div>
  );
}
