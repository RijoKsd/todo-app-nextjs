"use client";

import { useFormStatus } from "react-dom";

export default function LogoutButton() {
  const { pending } = useFormStatus();

  return (
    <button 
      type="submit" 
      disabled={pending} 
      className="btn-secondary"
    >
      {pending ? (
        <>
          <div className="spinner spinner-dark" style={{ width: '14px', height: '14px' }}></div>
          Logging out...
        </>
      ) : (
        "Logout"
      )}
    </button>
  );
}
