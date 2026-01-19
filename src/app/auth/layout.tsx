export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className='min-h-screen flex flex-col items-center justify-center bg-linear-to-br from-purple-50 to-purple-100 relative '>
      <div className='absolute w-96 h-96 -top-24 -right-24 rounded-full bg-white/10 blur-3xl'></div>
      <div className='absolute w-72 h-72 -bottom-12 -left-12 rounded-full bg-white/10 blur-3xl'></div>
      <div className='relative z-10'>{children}</div>
    </div>
  );
}
