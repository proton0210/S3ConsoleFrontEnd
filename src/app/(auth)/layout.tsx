import { ThemeSwitch } from "@/components/theme-switch";

interface MarketingLayoutProps {
  children: React.ReactNode;
}

export default async function Layout({ children }: MarketingLayoutProps) {
  return (
    <main className="relative flex flex-col items-center justify-center h-screen">
      {/* No site header here, so the theme switch sits in the corner. */}
      <ThemeSwitch className="absolute right-4 top-4" />
      {children}
    </main>
  );
}
