"use client";

import { NextUIProvider } from "@nextui-org/react";
import { Toaster } from "@/components/ui/sonner";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <NextUIProvider>
      {children}
      <Toaster />
    </NextUIProvider>
  );
}
