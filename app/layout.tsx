"use client";

import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SuggestedProductsSidebar } from "@/components/suggested-products-sidebar";
import { SidebarProvider, useSidebar } from "@/contexts/sidebar-context";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Product } from "@/lib/types";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Removed unused dummySuggestions

function AppLayout({ children }: { children: React.ReactNode }) {
  const { isSidebarOpen, setIsSidebarOpen } = useSidebar();
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [suggestionsError, setSuggestionsError] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchSuggestions = async () => {
      try {
        setLoading(true);
        const res = await fetch("/api/suggestions");
        if (!res.ok) {
          setSuggestions([]);
          setSuggestionsError("We couldn't load product suggestions right now.");
          return;
        }
        const data = await res.json();
        const list = Array.isArray(data) ? data : [];
        setSuggestions(list);
        setSuggestionsError(null);
      } catch (error) {
        console.error("Failed to fetch suggestions:", error);
        setSuggestions([]);
        setSuggestionsError("We couldn't load product suggestions right now.");
      } finally {
        setLoading(false);
      }
    };

    fetchSuggestions();
  }, []);

  const handleSuggestionClick = (id: string) => {
    router.push(`/dashboard/products/${id}`);
    setIsSidebarOpen(false);
  };

  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <SuggestedProductsSidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          suggestions={suggestions}
          onSuggestionClick={handleSuggestionClick}
          loading={loading}
          errorMessage={suggestionsError ?? undefined}
          emptyMessage="No suggested products right now."
        />
      </body>
    </html>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SidebarProvider>
      <AppLayout>{children}</AppLayout>
    </SidebarProvider>
  );
}
