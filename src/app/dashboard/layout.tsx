import { Outlet } from "react-router";
import { User2 } from "lucide-react";

import { Button } from "@/components/ui/button";

import { useAuthContext } from "@/features/auth/hooks/use-auth";

export default function DashboardLayout() {
  const { userInfo, logout } = useAuthContext();
  return (
    <div>
      <header className='flex justify-between px-6 py-3 border-b shadow-secondary'>
        <h1 className='font-semibold text-foreground sm:text-xl'>
          Vynspire Blogs
        </h1>
        <div>
          <div className='flex items-center gap-3'>
            <div className='border shadow-2xl rounded-2xl px-3 py-1.5 flex items-center gap-2 text-foreground'>
              <User2 size={16} />
              <p className='text-sm '>{userInfo?.email}</p>
            </div>
            <Button variant={"outline"} onClick={logout}>
              Logout
            </Button>
          </div>
        </div>
      </header>
      <Outlet />
    </div>
  );
}
