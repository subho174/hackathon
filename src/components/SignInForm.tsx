"use client";

import { signIn } from "next-auth/react";
import { useTransition } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signInSchema, signInSchemaType } from "../schemas/signInSchema";
import SignInButtons from "./SignInButtons";
import HomeLink from "./HomeLink";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useSearchParams } from "next/navigation";
import { useHydratedToast } from "../hooks/useHydratedToast";
import { Loader2 } from "lucide-react";

export function SignInForm() {
  const [isPending, startTransition] = useTransition();

  const searchParams = useSearchParams();
  const message = searchParams.get("code");

  // ✅ Always call the hook
  useHydratedToast(message ?? "", "error");

  const form = useForm<signInSchemaType>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const logIn = async (data: signInSchemaType) => {
    startTransition(async () => {
      await signIn("credentials", {
        callbackUrl: "/dashboard",
        ...data,
        isLoggingIn: true,
      });
    });
  };


  return (
    <div className={cn("flex flex-col gap-6")}>
      <Card>
        <CardHeader className="text-center">
          <p className="text-xl text-white">Welcome back</p>
        </CardHeader>
        <CardContent>
          <SignInButtons />
          <Form {...form}>
            <form onSubmit={form.handleSubmit(logIn)}>
              <div className="grid gap-6">
                <div className="relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-border">
                  <span className="relative z-10 bg-[#1f1f1f] px-2 text-white">
                    Or continue with
                  </span>
                </div>
                <div className="grid gap-6">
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
                  <Button type="submit" className="w-full" disabled={isPending}>
                    {isPending ? (
                      <>
                        <Loader2 className="animate-spin" />
                        Authenticating..
                      </>
                    ) : (
                      "Login"
                    )}
                  </Button>
                </div>
                <div className="text-center text-white text-sm">
                  Don&apos;t have an account ?{" "}
                  <Link
                    href="/sign-up"
                    className="font-medium underline underline-offset-4 text-[#fbaf03]"
                  >
                    Sign up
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
