"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useToast } from "@/components/ui/use-toast";
import { FaHome } from "react-icons/fa";
import Link from "next/link";

export default function SignIn() {
  const router = useRouter();

  const { toast } = useToast();

  const ENDPOINT = process.env.NEXT_PUBLIC_ENDPOINT;

  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  async function signInHandler() {
    const input = {
      email: email,
      password: password,
    };
    const response = await fetch(`${ENDPOINT}/auth/signin`, {
      method: "POST",
      body: JSON.stringify(input),
      headers: {
        "Content-Type": "application/json",
      },
    });

    const data = await response.json();

    console.log(data);

    if (data?.id) {
      localStorage.setItem("token", "Bearer" + " " + data.access_token);
      localStorage.setItem("id", data.id);
      localStorage.setItem("name", data.name);
      localStorage.setItem("email", data.email);
      router.push("/");
    } else {
      toast({
        title: "ERROR occured while logging in",
        description: data.message,
      });
    }
  }

  return (
    <>
      <div className="flex items-center justify-center min-h-screen bg-blue-50 p-4 sm:p-8">
        <Link href="/" className="absolute top-4 left-4 sm:top-8 sm:left-8">
          <FaHome className="h-8 w-8 text-black hover:text-gray-700" />
        </Link>

        <div
          className="absolute top-4 right-4 sm:top-8 sm:right-8 w-24 h-24 sm:w-48 sm:h-48"
          style={{
            backgroundImage: "url('/smileysun.gif')",
            backgroundSize: "contain",
            backgroundRepeat: "no-repeat",
          }}
        ></div>
        <div className="relative w-full max-w-md rounded-lg p-5 shadow-lg bg-white">
          <p className="text-title mt-5 text-center">Login to your account</p>
          <p className="text-dimmed text-color mt-5 text-center text-sm">
            Do not have an account yet?{" "}
            <Button
              variant="link"
              className="text-orange-500"
              onClick={() => router.push("/signup")}
            >
              Create account
            </Button>
          </p>
          <form>
            <div className="rounded-md p-6">
              <label className="text-color mb-2 text-sm font-semibold">
                Email
              </label>
              <br />
              <input
                type="email"
                className="input-border-color text-color mb-4 w-full rounded-md px-3 py-2"
                placeholder="you@gmail.com"
                required
                onChange={(e) => setEmail(e.target.value)}
              />
              <br />
              <label className="text-color mb-2 text-sm font-semibold">
                Password
              </label>
              <input
                type="password"
                className="input-border-color text-color mb-4 w-full rounded-md px-3 py-2"
                placeholder="Your password"
                required
                onChange={(e) => setPassword(e.target.value)}
              />
              <div className="flex justify-center mt-6">
                <Button type="submit" onClick={signInHandler}>
                  Sign in
                </Button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
