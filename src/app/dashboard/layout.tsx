import { User2 } from "lucide-react";
import { Outlet } from "react-router";

import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { useAuthContext } from "@/features/auth/hooks/use-auth";

export default function DashboardLayout() {
  const { userInfo, logout } = useAuthContext();

  return (
    <div className='min-h-screen bg-background text-foreground transition-colors duration-300'>
      <header className='flex justify-between px-6 py-3 border-b shadow-sm'>
        <h1 className='font-semibold text-foreground sm:text-xl'>
          Vynspire Blogs
        </h1>
        <div className='flex items-center gap-3'>
          <ThemeToggle />

          <div className='border shadow-sm rounded-2xl px-3 py-1.5 flex items-center gap-2 text-foreground bg-card'>
            <User2 size={16} />
            <p className='text-sm font-medium'>{userInfo?.email}</p>
          </div>

          <Button variant={"outline"} onClick={logout}>
            Logout
          </Button>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
