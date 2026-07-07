import type { Metadata } from "next";
import { Anton, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import CursorGlow from "@/components/CursorGlow";
import GrainOverlay from "@/components/GrainOverlay";

const anton = Anton({
  weight: "400",
  variable: "--font-anton",
  subsets: ["latin"],
});

const grotesk = Space_Grotesk({
  variable: "--font-grotesk",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kanav Gupta — AI Specialist & Developer",
  description:
    "I build agentic systems and motion-heavy interfaces. Claude, Gemini, DeepSeek, Groq pipelines wired through n8n, Supabase and Next.js + React Three Fiber front-ends. Based in Delhi, India.",
  metadataBase: new URL("https://kanavgupta.dev"),
  openGraph: {
    title: "Kanav Gupta — AI Specialist & Developer",
    description:
      "Agentic systems, automation pipelines and motion-heavy interfaces.",
    type: "website",
  },
};

const themeInit = `
try {
  const t = localStorage.getItem("theme");
  if (t === "light" || t === "dark") document.documentElement.dataset.theme = t;
  else document.documentElement.dataset.theme = "dark";
} catch (e) { document.documentElement.dataset.theme = "dark"; }
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      suppressHydrationWarning
      className={`${anton.variable} ${grotesk.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        {children}
        <CursorGlow />
        <GrainOverlay />
      </body>
    </html>
  );
}
