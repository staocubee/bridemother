import type { Metadata } from "next";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata: Metadata = { title: "Admin login", robots: { index: false, follow: false } };

export default function LoginPage() {
  return (
    <div className="container-page py-20">
      <div className="mx-auto max-w-sm rounded-3xl border border-line bg-white p-8">
        <p className="eyebrow">Admin</p>
        <h1 className="mt-2 font-display text-3xl font-semibold">Log in</h1>
        <p className="mt-2 text-sm text-ink-soft">Enter the admin password to manage the shop.</p>
        <LoginForm />
      </div>
    </div>
  );
}
