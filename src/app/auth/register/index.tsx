import RegisterForm from "@/features/auth/components/register-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function RegisterPage() {
  return (
    <div className='h-full flex justify-center min-h-dvh items-center'>
      <Card className='w-full sm:max-w-md'>
        <CardHeader>
          <CardTitle>Register</CardTitle>
          <CardDescription>Welcome to Vynspire Blogs</CardDescription>
        </CardHeader>
        <CardContent>
          <RegisterForm />
        </CardContent>
      </Card>
    </div>
  );
}
