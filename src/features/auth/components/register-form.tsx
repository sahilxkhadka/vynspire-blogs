import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { NavLink, useNavigate } from "react-router";
import z from "zod";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

import { useAuthContext } from "@/features/auth/hooks/use-auth";
import useLocalStorage from "@/hooks/use-local-storage";
import { HOME_ROUTE, LOGIN_ROUTE } from "@/router/path";
import { registerFormSchema } from "../schema";

type TRegisterForm = z.infer<typeof registerFormSchema>;

export default function RegisterForm() {
  const [, setStoredUser] = useLocalStorage("user");
  const { setUserInfo } = useAuthContext();

  const navigate = useNavigate();

  const form = useForm<TRegisterForm>({
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
    resolver: zodResolver(registerFormSchema),
  });

  const onSubmit = async (data: TRegisterForm) => {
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

      <Controller
        name='confirmPassword'
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={field.name}>Confirm Password</FieldLabel>
            <Input
              {...field}
              type='password'
              id={field.name}
              aria-invalid={fieldState.invalid}
              placeholder='Confirm your password'
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
      <div className='space-y-2'>
        <div>
          Already have an account?{" "}
          <NavLink to={LOGIN_ROUTE} className='text-blue-600 hover:underline'>
            Login
          </NavLink>
        </div>

        <Button type='submit' loading={form.formState.isSubmitting}>
          Register
        </Button>
      </div>
    </form>
  );
}
