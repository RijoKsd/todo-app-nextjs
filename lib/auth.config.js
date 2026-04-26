export const authConfig = {
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnDashboard = nextUrl.pathname.startsWith("/dashboard");
      const isAuthPage = nextUrl.pathname.startsWith("/login") || nextUrl.pathname.startsWith("/register");
      const isHomePage = nextUrl.pathname === "/";

      if (isOnDashboard) {
        if (isLoggedIn) return true;
        return false; // Automatically redirects to /login
      }

      if (isAuthPage || (isHomePage && isLoggedIn)) {
        if (isLoggedIn) return Response.redirect(new URL("/dashboard", nextUrl));
        return true;
      }

      return true;
    },
  },
  providers: [], // Identity providers go here later
};

/*
EXPLANATION:
- authConfig: This is a "lite" version of the auth settings.
- authorized: This is a middleware-specific callback. It returns 'true' 
  if the user is allowed to see the page, or 'false' to kick them to login.
- By keeping this separate, we don't import 'pg' into the Edge runtime.
*/
