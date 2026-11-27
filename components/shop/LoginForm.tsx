"use client";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { TextInput } from "@/components/ui/TextInput";

const schema = z.object({ email: z.string().email("Enter a valid email, for example name@example.com"), password: z.string().min(8, "Use at least 8 characters"), terms: z.literal(true, { error: "Accept the terms to continue" }) });
type F = z.infer<typeof schema>;

export function LoginForm() {
  const { register, handleSubmit, formState: { errors, isSubmitting, isSubmitSuccessful } } = useForm<F>({ resolver: zodResolver(schema) });
  const list = Object.values(errors);
  return (
    <form onSubmit={handleSubmit(async () => { await new Promise((r) => setTimeout(r, 500)); })} noValidate className="mx-auto flex w-full max-w-[570px] flex-col gap-[14px] px-sp-16">
      {list.length > 0 && <div role="alert" className="flex gap-sp-10 bg-danger-bg p-sp-16 text-sm text-danger"><AlertCircle aria-hidden className="size-4 shrink-0" /><div><p className="font-medium">Fix the following to continue:</p><ul className="list-disc pl-sp-16">{list.map((e) => <li key={e.message}>{e.message}</li>)}</ul></div></div>}
      {isSubmitSuccessful && <p role="status" className="text-sm text-ok">Account sign-in is not connected yet in this preview.</p>}
      <TextInput hideLabel label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
      <TextInput hideLabel label="Password" type="password" autoComplete="current-password" error={errors.password?.message} {...register("password")} />
      <div className="flex items-center justify-between text-[11px]"><Link href="/account/login" className="relative after:absolute after:-inset-y-sp-16 after:inset-x-0">Forgot your password?</Link><Link href="/" className="relative inline-flex items-center gap-sp-5 after:absolute after:-inset-y-sp-16 after:inset-x-0"><span aria-hidden>←</span> Back to store</Link></div>
      <label className="flex items-start gap-sp-10 text-sm"><input type="checkbox" className="mt-1 size-4" {...register("terms")} /> I agree with the <Link href="/pages/terms-and-condition" className="underline">Terms and conditions</Link></label>
      <Button type="submit" variant="secondary" block loading={isSubmitting}>Sign in</Button>
      <Button type="button" block>Create account</Button>
    </form>
  );
}
