import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { logout } from "@/app/admin/actions";
import { isAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Admin", robots: { index: false, follow: false } };

async function AdminOnly({ children }: { children: ReactNode }) {
  if (!(await isAdmin())) redirect("/admin/login");
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-5">
        <Link href="/admin" className="font-display text-2xl font-semibold">
          Shop admin
        </Link>
        <div className="flex items-center gap-3">
          <Link href="/shop" className="text-sm font-medium text-ink-soft underline-offset-4 hover:text-ink hover:underline">
            View shop
          </Link>
          <form action={logout}>
            <button type="submit" className="btn btn-outline px-4 py-2">
              Log out
            </button>
          </form>
        </div>
      </div>
      {children}
    </>
  );
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="container-page py-10">
      <Suspense fallback={<p className="text-ink-soft">Loading…</p>}>
        <AdminOnly>{children}</AdminOnly>
      </Suspense>
    </div>
  );
}
