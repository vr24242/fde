import "server-only";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { isAdminAuthorized } from "./admin-auth";

/** Second gate behind the proxy: every admin data read calls this first. */
export async function requireAdmin() {
  const auth = (await headers()).get("authorization");
  if (!isAdminAuthorized(auth, process.env.ADMIN_PASSWORD)) notFound();
}

const ist = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });

/** A moment in time, shown in IST. */
export const formatIST = (d: Date) => ist.format(d);
