import type { ReactNode } from "react";
import { Card } from "@/components/ui/card";

export const AuthLayout = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className="mx-auto grid max-w-4xl items-center gap-8 py-4 md:grid-cols-2 md:py-10">
    <img src="/images/Login.webp" alt="" className="hidden w-full rounded-xl md:block" />
    <Card className="mx-auto w-full max-w-sm p-6">
      <h1 className="mb-4 text-center text-2xl font-bold">{title}</h1>
      {children}
    </Card>
  </div>
);
