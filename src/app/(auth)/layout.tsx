export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen flex items-center justify-center bg-background text-foreground p-4 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-50">
        <div className="absolute left-1/2 top-1/3 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-mint/10 blur-[140px]" />
      </div>
      <div className="relative w-full flex items-center justify-center">{children}</div>
    </div>
  );
}
