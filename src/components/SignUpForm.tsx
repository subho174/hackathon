"use client";

import { signIn } from "next-auth/react";
import { useEffect, useTransition } from "react";
import Link from "next/link";
import { SignUpButtons } from "./SignUpButtons";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema, signUpSchemaType } from "../schemas/signUpSchema";
import HomeLink from "./HomeLink";
import { toast } from "sonner";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

export function SignUpForm({
  errorMessage,
  ...props
}: {
  errorMessage?: string;
}) {
  const [isPending, startTransition] = useTransition();

  const signUp = (data: signUpSchemaType) => {
    startTransition(async () => {
      await signIn("credentials", {
        callbackUrl: "/dashboard",
        ...data,
        isLoggingIn: false,
      });
    });
  };

  const form = useForm({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  useEffect(() => {
    if (errorMessage) toast.error(errorMessage);
  }, [errorMessage]);

  return (
    <div className={cn("flex flex-col gap-6")} {...props}>
      <Card>
        <CardHeader className="text-center">
          <p className="text-xl text-white">Create an Account</p>
        </CardHeader>
        <CardContent>
          <SignUpButtons />
          <Form {...form}>
            <form onSubmit={form.handleSubmit(signUp)}>
              <div className="grid gap-6">
                <div className="relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-border">
                  <span className="relative z-10 bg-[#1f1f1f] px-2 text-white">
                    Or continue with
                  </span>
                </div>
                <div className="grid gap-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter your name" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter your email id" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Password</FormLabel>
                        <FormControl>
                          <Input placeholder="Enter password" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="submit"
                    className="w-full"
                    //   variant="custom"
                    disabled={isPending}
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="animate-spin" />
                        Just a moment..
                      </>
                    ) : (
                      "Sign Up"
                    )}
                  </Button>
                </div>
                <div className="text-center text-sm text-white">
                  Already have an account ?{" "}
                  <Link
                    href="/sign-in"
                    className="font-medium underline underline-offset-4 text-[#fbaf03]"
                  >
                    LogIn
                  </Link>
                </div>
              </div>
            </form>
          </Form>
          <HomeLink />
        </CardContent>
      </Card>
    </div>
  );
}
