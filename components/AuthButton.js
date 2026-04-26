"use client";

import { useFormStatus } from "react-dom";

export default function AuthButton({ label, loadingLabel }) {
  const { pending } = useFormStatus();

  return (
    <button 
      type="submit" 
      disabled={pending} 
      className="btn"
      style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
    >
      {pending ? (
        <>
          <div className="spinner" style={{ width: '18px', height: '18px' }}></div>
          {loadingLabel || label + "ing..."}
        </>
      ) : (
        label
      )}
    </button>
  );
}
