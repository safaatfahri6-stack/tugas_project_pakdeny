"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { GoogleIcon } from "@/components/google-icon";
import { Logo } from "@/components/logo";
import { useAuth, useUser } from "@/firebase";
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";

export default function LoginPage() {
  const auth = useAuth();
  const { user, loading } = useUser();
  const router = useRouter();

  const [isSigningIn, setIsSigningIn] = useState(false);

  // Provider dibuat sekali agar tidak recreate setiap render
  const provider = new GoogleAuthProvider();

  useEffect(() => {
    if (!loading && user && !isSigningIn) {
      router.push("/dashboard");
    }
  }, [user, loading, isSigningIn, router]);

  const handleSignIn = useCallback(async () => {
    if (!auth) return;

    // Jika lagi sign in, jangan buka popup lagi
    if (isSigningIn) return;

    setIsSigningIn(true);

    try {
      await signInWithPopup(auth, provider);
    } catch (error: any) {
      // Log detail error agar tahu penyebab sebenarnya
      console.error("Google Sign-In Error:", error.code, error.message);

      // Tangani error popup tertutup
      if (error.code === "auth/popup-closed-by-user") {
        console.warn("Popup ditutup sebelum login selesai.");
      }
    } finally {
      setIsSigningIn(false);
    }
  }, [auth, isSigningIn, provider]);

  if (loading || user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <main className="flex items-center justify-center min-h-screen bg-background p-4">
      <Card className="w-full max-w-md shadow-xl">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4">
            <Logo />
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight">
            Welcome to SupportZen
          </CardTitle>
          <CardDescription>
            Sign in to access your customer support dashboard.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <p className="text-center text-sm text-muted-foreground">
            Experience seamless support and manage your tickets with ease.
          </p>
        </CardContent>

        <CardFooter>
          <Button
            className="w-full"
            size="lg"
            onClick={handleSignIn}
            disabled={isSigningIn}
          >
            <GoogleIcon className="mr-2 h-5 w-5" />
            {isSigningIn ? "Signing in..." : "Sign in with Google"}
          </Button>
        </CardFooter>
      </Card>
    </main>
  );
}
