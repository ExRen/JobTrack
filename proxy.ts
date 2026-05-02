import { auth } from "@/lib/auth/server";

const neonMiddleware = auth.middleware({
  loginUrl: "/auth/sign-in",
});

export function proxy(req: any) {
  return neonMiddleware(req);
}

export const config = {
  matcher: ["/dashboard/:path*", "/applications/:path*"],
};
