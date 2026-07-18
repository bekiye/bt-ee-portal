// src/pages/Login.jsx
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

export default function Login() {
  const { loginWithGoogle } = useAuth();
  const [error, setError] = useState("");

  const handleLogin = async () => {
    try {
      setError("");
      await loginWithGoogle();
    } catch (err) {
      setError("Failed to sign in. Please try again.");
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-indigo-600 to-slate-900 px-4 relative overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 rounded-full bg-blue-400/20 blur-3xl"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 rounded-full bg-indigo-500/20 blur-3xl"></div>

      <div className="max-w-md w-full bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border border-white/20 p-8 text-center relative z-10">
        <div className="mb-8">
          {/* Renders your BT logo.png */}
          <div className="flex justify-center mb-4">
            <img 
              src="/BT logo.png" 
              alt="BT Logo" 
              className="w-20 h-20 object-contain drop-shadow-md rounded-2xl" 
              onError={(e) => {
                // Fallback icon if logo image is missing
                e.target.style.display = 'none';
              }}
            />
          </div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">BT EE Exercise Portal</h1>
          <p className="text-slate-500 mt-3 text-sm leading-relaxed">
            Standardized Ethiopian Higher Education Entrance Examination Training Hub for Natural Science Stream Students.
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-600 text-xs font-semibold rounded-xl border border-red-100">
            {error}
          </div>
        )}

        <button
          onClick={handleLogin}
          className="w-full py-3.5 px-4 flex items-center justify-center gap-3 border border-slate-200 rounded-xl text-slate-700 font-bold hover:bg-slate-50 transition-all bg-white shadow-sm hover:shadow active:scale-95"
        >
          {/* Google Icon SVG */}
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#EA4335" d="M12 5.04c1.62 0 3.08.56 4.22 1.66l3.15-3.15C17.45 1.74 14.93 1 12 1 7.37 1 3.4 3.66 1.48 7.56l3.78 2.93c.89-2.67 3.39-4.45 6.74-4.45z"/>
            <path fill="#4285F4" d="M23.49 12.27c0-.81-.07-1.59-.2-2.34H12v4.43h6.44c-.28 1.47-1.11 2.71-2.36 3.55l3.66 2.84c2.14-1.97 3.39-4.88 3.39-8.48z"/>
            <path fill="#FBBC05" d="M5.26 14.39c-.23-.69-.36-1.43-.36-2.19s.13-1.5.36-2.19L1.48 7.07C.54 8.97 0 11.08 0 13.29s.54 4.32 1.48 6.22l3.78-3.12z"/>
            <path fill="#34A853" d="M12 23c3.24 0 5.97-1.08 7.96-2.91l-3.66-2.84c-1.01.68-2.31 1.09-3.8 1.09-3.35 0-5.85-1.78-6.74-4.45l-3.78 2.93C3.4 19.34 7.37 22 12 23z"/>
          </svg>
          Continue with Google
        </button>

        <p className="mt-8 text-xs text-slate-400 font-medium">
          Secure authentication verified by Google Firebase.
        </p>
      </div>
    </div>
  );
}