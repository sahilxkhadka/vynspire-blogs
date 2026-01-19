import useLocalStorage from "@/hooks/useLocalStorage";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { REGISTER_ROUTE } from "@/router/path";
import { NavLink } from "react-router";
import z from "zod";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { loginFormSchema } from "../schema";

type TLoginForm = z.infer<typeof loginFormSchema>;

export default function LoginForm() {
  const [, setUser] = useLocalStorage("user");
  const form = useForm<TLoginForm>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginFormSchema),
  });

  const onSubmit = (data: TLoginForm) => {
    try {
      setUser({
        email: data.email,
        password: data.password,
        token: crypto.randomUUID(),
      });
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4'>
      <Controller
        name='email'
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name}>Email</FieldLabel>
            <Input
              {...field}
              type='email'
              id={field.name}
              aria-invalid={fieldState.invalid}
              placeholder='Enter your email'
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Controller
        name='password'
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name}>Password</FieldLabel>
            <Input
              {...field}
              type='password'
              id={field.name}
              aria-invalid={fieldState.invalid}
              placeholder='Enter your password'
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <div className='space-y-2'>
        <div>
          Don't have an account?{" "}
          <NavLink
            to={REGISTER_ROUTE}
            className='text-blue-600 hover:underline'
          >
            Sign Up
          </NavLink>
        </div>
        <Button>Login</Button>
      </div>
    </form>
  );
}
