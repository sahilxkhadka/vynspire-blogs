import LoginForm from "@/features/auth/components/login-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function LoginPage() {
  return (
    <div className='h-full flex justify-center min-h-dvh items-center'>
      <Card className='w-full sm:max-w-md'>
        <CardHeader>
          <CardTitle>Register</CardTitle>
          <CardDescription>Welcome to Vynspire Blogs</CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm />
        </CardContent>
      </Card>
    </div>
  );
}
