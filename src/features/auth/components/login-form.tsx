import useLocalStorage from "@/hooks/use-local-storage";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { HOME_ROUTE, REGISTER_ROUTE } from "@/router/path";
import { NavLink, useNavigate } from "react-router";
import z from "zod";

import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { useAuthContext } from "@/features/auth/hooks/use-auth";
import { loginFormSchema } from "../schema";

type TLoginForm = z.infer<typeof loginFormSchema>;

export default function LoginForm() {
  const [, setStoredUser] = useLocalStorage("user");
  const { setUserInfo } = useAuthContext();

  const navigate = useNavigate();

  const form = useForm<TLoginForm>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginFormSchema),
  });

  const onSubmit = async (data: TLoginForm) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const payload = {
        email: data.email,
        token: crypto.randomUUID(),
      };
      setUserInfo(payload);
      setStoredUser(payload);
      navigate(HOME_ROUTE);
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
        <Button type='submit' loading={form.formState.isSubmitting}>
          Login
        </Button>
      </div>
    </form>
  );
}
