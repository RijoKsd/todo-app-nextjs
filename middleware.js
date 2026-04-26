import NextAuth from "next-auth";
import { authConfig } from "./lib/auth.config";

export default NextAuth(authConfig).auth;

export const config = {
  // Use matcher to exclude public files, images, etc.
  matcher: ["/((?!api|_next/static|_next/image|.*\\.png$).*)"],
};

/*
EXPLANATION:
- NextAuth(authConfig).auth: This initializes just the session checking part 
  of NextAuth without loading the database drivers.
- matcher: This ensures the middleware runs on every page except for internal 
  Next.js files and static assets.
*/
