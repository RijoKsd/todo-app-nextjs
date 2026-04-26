import { query } from "@/lib/db";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import Link from "next/link";
import AuthButton from "@/components/AuthButton";

export default function RegisterPage() {
  async function handleRegister(formData) {
    "use server";
    const email = formData.get("email");
    const password = formData.get("password");

    if (!email || !password) return;

    // Hash the password for security
    const hashedPassword = bcrypt.hashSync(password, 10);

    try {
      // RAW SQL: Insert new user
      await query(
        "INSERT INTO users (email, password) VALUES ($1, $2)",
        [email, hashedPassword]
      );
    } catch (error) {
      console.error("Registration error:", error);
      return; // In a real app, you'd show an error message
    }

    redirect("/login");
  }

  return (
    <div className="auth-container">
      <h1>Create Account</h1>
      <form action={handleRegister}>
        <div className="form-group">
          <label>Email Address</label>
          <input type="email" name="email" required placeholder="name@example.com" />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input type="password" name="password" required placeholder="Min. 8 characters" />
        </div>
        <AuthButton label="Sign Up" loadingLabel="Creating Account..." />
      </form>
      <p className="auth-footer">
        Already have an account? <Link href="/login">Login</Link>
      </p>
    </div>
  );
}

/*
EXPLANATION:
- bcrypt.hashSync: Never store passwords as plain text! This turns "password123" 
  into a complex random-looking string that can't be reversed easily.
- INSERT INTO users: $1 and $2 are placeholders for email and hashedPassword.
- redirect(): Moves the user to the login page after a successful signup.
*/
