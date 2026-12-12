import { TailwindIndicator } from "@/components/tailwind-indicator";
import { StructuredData } from "@/components/structured-data";
import { cn, constructMetadata } from "@/lib/utils";
import { type Metadata, Viewport } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import {
  ClerkProvider,
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import { Inter } from "next/font/google";
import { RedditPixel } from "@/components/reddit-pixel";
import { MaintenanceNotice } from "@/components/maintenance-notice";
import { ThemeProvider } from "@/components/theme-provider";
import { PostHogIdentify } from "@/components/posthog-identify";
import { ConsentBanner } from "@/components/consent-banner";
import { GlassToaster } from "@/components/liquid-glass/glass-toast";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = constructMetadata({});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  colorScheme: "light",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
        <html lang="en" suppressHydrationWarning>
        <head>
          <link rel="preconnect" href="https://rsms.me/" />
          <link rel="stylesheet" href="https://rsms.me/inter/inter.css" />
          <StructuredData type="website" />
          <StructuredData type="software" />
          {/* Twitter conversion tracking base code */}
          <script
            dangerouslySetInnerHTML={{
              __html: `
                !function(e,t,n,s,u,a){e.twq||(s=e.twq=function(){s.exe?s.exe.apply(s,arguments):s.queue.push(arguments);
                },s.version='1.1',s.queue=[],u=t.createElement(n),u.async=!0,u.src='https://static.ads-twitter.com/uwt.js',
                a=t.getElementsByTagName(n)[0],a.parentNode.insertBefore(u,a))}(window,document,'script');
                twq('config','pyshe');
              `,
            }}
          />
          {/* End Twitter conversion tracking base code */}
        </head>
        <body
          className={cn(
            "min-h-screen antialiased w-full mx-auto scroll-smooth",
            inter.variable
          )}
        >
          {/* Remembers each visitor's light/dark choice (default light).
              Every page follows it: the dark tokens sit on <html data-theme>. */}
          <ThemeProvider
            attribute="data-theme"
            defaultTheme="light"
            enableSystem={false}
            enableColorScheme={false}
            storageKey="buckets-theme"
            disableTransitionOnChange
          >
            <MaintenanceNotice />
            {children}
            {/* Liquid Glass toasts (copy confirmations). */}
            <GlassToaster gather={false} side="bottom" />
          </ThemeProvider>
            <GoogleAnalytics gaId="G-W5G449QF3Y" />
            <RedditPixel />
            <PostHogIdentify />
            <ConsentBanner />
        </body>
      </html>
    </ClerkProvider>
  );
}
