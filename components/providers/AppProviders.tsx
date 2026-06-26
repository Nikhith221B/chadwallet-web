"use client";

import type { ReactNode } from "react";
import { Toaster } from "sonner";
import { ProfileSync } from "@/components/auth/ProfileSync";
import { PrivyProvider } from "@/components/providers/PrivyProvider";

type AppProvidersProps = {
  children: ReactNode;
};

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <PrivyProvider>
      <ProfileSync />
      {children}
      <Toaster
        theme="dark"
        position="bottom-center"
        toastOptions={{
          classNames: {
            toast:
              "border border-white/10 bg-zinc-900 text-white shadow-xl",
            success: "border-[#39ff14]/30 text-[#39ff14]",
            error: "border-red-500/30 text-red-300",
          },
        }}
      />
    </PrivyProvider>
  );
}
