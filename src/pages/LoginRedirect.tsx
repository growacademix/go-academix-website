import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { APP_LOGIN_URL } from "@/lib/appUrls";
import logo from "@/assets/go-academix-stacked-color.png.asset.json";

export default function LoginRedirect() {
  useEffect(() => {
    window.location.replace(APP_LOGIN_URL);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-6">
      <Helmet>
        <title>Login | GO ACADEMIX</title>
        <meta name="robots" content="noindex" />
        <meta http-equiv="refresh" content={`0; url=${APP_LOGIN_URL}`} />
      </Helmet>
      <div className="text-center max-w-md">
        <img src={logo.url} alt="GO ACADEMIX" className="h-16 w-auto mx-auto mb-8" />
        <h1 className="text-2xl font-semibold text-foreground mb-2">
          Taking you to the app
        </h1>
        <p className="text-muted-foreground mb-8">
          Sign in at app.goacademix.com. If nothing happens, use the button below.
        </p>
        <Button asChild className="rounded-full">
          <a href={APP_LOGIN_URL}>Continue to login</a>
        </Button>
        <p className="mt-6 text-sm">
          <Link to="/" className="text-primary hover:underline">
            Back to goacademix.com
          </Link>
        </p>
      </div>
    </div>
  );
}
