import { signIn } from "@/lib/auth";
import Link from "next/link";
import { redirect } from "next/navigation";
import AuthButton from "@/components/AuthButton";

export default async function LoginPage({ searchParams }) {
  const params = await searchParams;
  const error = params?.error;

  async function handleLogin(formData) {
    "use server";
    console.log("Login attempt for:", formData.get("email"));
    try {
      await signIn("credentials", {
        email: formData.get("email"),
        password: formData.get("password"),
        redirectTo: "/dashboard",
      });
    } catch (err) {
      if (err.type === "CredentialsSignin") {
        redirect("/login?error=Invalid credentials");
      }
      throw err; // Important: Next.js redirect relies on throwing an error
    }
  }

  return (
    <div className="auth-container">
      <h1>Welcome Back</h1>
      {error && <p style={{ color: '#ef4444', textAlign: 'center', marginBottom: '1rem' }}>{error}</p>}
      <form action={handleLogin}>
        <div className="form-group">
          <label>Email Address</label>
          <input type="email" name="email" required placeholder="name@example.com" />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input type="password" name="password" required placeholder="••••••••" />
        </div>
        <AuthButton label="Sign In" loadingLabel="Signing In..." />
      </form>
      <p className="auth-footer">
        Don't have an account? <Link href="/register">Sign Up</Link>
      </p>
    </div>
  );
}

/*
EXPLANATION:
- signIn("credentials", formData): This tells NextAuth to use our authorize() 
  function in lib/auth.js to check the email and password.
- searchParams: Used to show an error message if the login fails.
*/
