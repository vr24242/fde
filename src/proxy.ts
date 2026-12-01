import { NextResponse, type NextRequest } from "next/server";
import { isAdminAuthorized } from "@/lib/admin-auth";

/** Password-protects /admin with HTTP Basic auth. The admin layout checks again on the server. */
export function proxy(request: NextRequest) {
  if (isAdminAuthorized(request.headers.get("authorization"), process.env.ADMIN_PASSWORD)) {
    return NextResponse.next();
  }
  return new NextResponse("Authentication required.", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="FDE Network admin", charset="UTF-8"',
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
