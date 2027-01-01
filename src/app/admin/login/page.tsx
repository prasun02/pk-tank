import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getAdminSession, isAdminConfigured } from "@/lib/auth";
import { AdminLoginForm } from "@/components/AdminLoginForm";

export const metadata: Metadata = {
  title: "Admin Sign In",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session && session.role === "admin") {
    redirect("/admin");
  }

  return (
    <section className="min-h-[75vh] bg-[#f6f8fb] flex items-center justify-center px-4 py-14">
      <AdminLoginForm isConfigured={isAdminConfigured()} />
    </section>
  );
}
