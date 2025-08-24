import type { Route } from "./+types/login";

import { useState } from 'react';
import { Button } from '~/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '~/components/ui/card';
import { Alert, AlertDescription } from '~/components/ui/alert';
import { Loader2, X } from 'lucide-react';
import type { ActionFunctionArgs, LoaderFunctionArgs } from "react-router";
import { redirect } from "react-router";
import { useSubmit } from "react-router";
import { authenticator } from "~/auth/auth.server";
import { sessionStorage } from "~/auth/session.server";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Enfusion AI | Login" },
    { name: "description", content: "Access the Enfusion AI Console" },
  ];
}

export async function loader({ request }: LoaderFunctionArgs) {
  try {
    const session = await sessionStorage.getSession(
      request.headers.get("Cookie")
    );

    if (session && session.data && session.has("data") && session.id) {
      return redirect("/");
    }

    // If no user returned, redirect to login
    return null;
  } catch (error) {
    console.error("err: ", error);
    return null;
  }
}

export const action = async ({ request }: ActionFunctionArgs) => {
  console.log("authenticator: ", authenticator);
  const user = await authenticator.authenticate("twitter2", request);
  console.log("User: ", user);
};

export default function LoginPage() {
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const submit = useSubmit();

  const authenticateWithX = (e: { preventDefault: () => void }) => {
    e.preventDefault();

    submit(null, {
      method: "POST",
      // action: "/auth/x",
    });
  };

  // Success state
  if (isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4 py-8">
        <Card className="shadow-lg max-w-md w-full">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-semibold">
              Welcome! 🎉
            </CardTitle>
            <CardDescription>
              You've successfully signed in with X
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button
              onClick={() => setIsAuthenticated(false)}
              variant="secondary"
            >
              Sign Out
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-8">
      <div className="w-full max-w-md space-y-8">
        {/* Logo/Brand Section */}
        <div className="text-center">
          <div className="mx-auto h-16 w-16 bg-primary rounded-full flex items-center justify-center mb-4">
            <img className="flex items-center justify-center" src="/logo.png" alt="Enfusion AI" height="150px" width="150px" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">Enfusion AI</h1>
          <p className="text-muted-foreground mt-2">Sign in to your account to continue</p>
        </div>

        {/* Login Card */}
        <Card className="shadow-lg">
          <CardHeader className="space-y-2 text-center">
            <CardTitle className="text-2xl font-semibold">
              Sign In
            </CardTitle>
            <CardDescription>
              Connect with your X account to get started
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Error Alert */}
            {error && (
              <Alert className="border-destructive bg-destructive/10">
                <AlertDescription className="text-destructive">{error}</AlertDescription>
              </Alert>
            )}

            {/* X Login Button */}
            <Button
              onClick={authenticateWithX}
              disabled={isLoading}
              className="w-full bg-black hover:bg-gray-800 text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed hover:cursor-pointer"
              size="lg"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Connecting...
                </>
              ) : (
                <>
                  <X className="h-5 w-5" />
                  Continue with X
                </>
              )}
            </Button>

            {/* Additional Info */}
            <div className="text-center space-y-4">
              <p className="text-sm text-muted-foreground">
                By continuing, you agree to our{' '}
                <button className="text-primary hover:underline hover:cursor-pointer">
                  Terms of Service
                </button>{' '}
                and{' '}
                <button className="text-primary hover:underline hover:cursor-pointer">
                  Privacy Policy
                </button>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center">
          <p className="text-muted-foreground text-sm">
            Don't have an X account?{' '}
            <button 
              className="text-primary hover:underline hover:cursor-pointer font-medium"
              onClick={() => window.open('https://x.com/signup', '_blank')}
            >
              Create one here
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}