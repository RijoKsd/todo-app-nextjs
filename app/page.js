import Link from "next/link";

export default function HomePage() {
  return (
    <div className="auth-container" style={{ textAlign: 'center' }}>
      <h1>Todo Planner</h1>
      <p style={{ color: '#64748b', marginBottom: '2rem' }}>
        A simple, secure, and beautiful way to manage your daily tasks.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <Link href="/login" className="btn">Get Started</Link>
        <Link href="/register" style={{ color: '#64748b', fontSize: '0.875rem', textDecoration: 'none' }}>
          Create an account
        </Link>
      </div>
    </div>
  );
}
