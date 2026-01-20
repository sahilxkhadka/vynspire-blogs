import { Outlet } from "react-router";

export default function AuthLayout() {
  return (
    <div className='flex justify-center min-h-dvh items-center'>
      <Outlet />
    </div>
  );
}
