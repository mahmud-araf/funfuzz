"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FaHome } from "react-icons/fa";
import { useRouter } from "next/navigation";

export default function SignUp() {
  const router = useRouter();
  return (
    <>
      <div className="flex items-center justify-center min-h-screen bg-blue-50 p-4 sm:p-8">
        <Link href="/" className="absolute top-4 left-4 sm:top-8 sm:left-8">
          <FaHome className="h-8 w-8 text-black hover:text-gray-700" />
        </Link>
        <div className="absolute flex items-center justify-center">
          <div
            className="mt-5 rounded-lg p-10 shadow-lg"
            style={{ backgroundColor: "#FFF" }}
          >
            <p className="text-title mt-5 text-center">Create a new account</p>
            <p className="text-dimmed text-color mt-5 text-center text-sm">
              Already have an account yet?{" "}
              <Button
                variant="link"
                className="text-orange-500"
                onClick={() => router.push("/signin")}
              >
                Sign in
              </Button>
            </p>
            <form>
              <div className="rounded-md p-6">
                <label className="text-color mb-2 text-sm font-semibold">
                  Username
                </label>
                <br />
                <input
                  type="text"
                  className="input-border-color text-color mb-4 w-full rounded-md px-3 py-2"
                  placeholder="your name"
                  required
                />

                <label className="text-color mb-2 text-sm font-semibold">
                  Email
                </label>
                <br />
                <input
                  type="email"
                  className="input-border-color text-color mb-4 w-full rounded-md px-3 py-2"
                  placeholder="you@gmail.com"
                  required
                />

                <label className="text-color mb-2 text-sm font-semibold">
                  Password
                </label>
                <br />
                <input
                  type="password"
                  className="input-border-color text-color mb-4 w-full rounded-md px-3 py-2"
                  placeholder="Your password"
                  required
                />
                <div className="flex justify-center mt-6">
                  <Button type="submit">Create</Button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
