import { useEffect, useState } from "react";
import { useAuth } from "../auth/auth";

export function SignInModal() {
  const { isSignInOpen, closeSignIn, completeGoogleSignIn } = useAuth();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isSignInOpen) {
      setEmail("");
      setError(null);
    }
  }, [isSignInOpen]);

  if (!isSignInOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Sign in"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) closeSignIn();
      }}
    >
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-white">Sign in to Post</h2>
            <p className="mt-1 text-sm text-slate-400">
              To prevent spam and keep our community safe, please sign in with your Gmail account to manage your listings.
            </p>
          </div>
          <button
            onClick={closeSignIn}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-800 hover:text-white"
            aria-label="Close"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="mt-6 rounded-xl border border-slate-800 bg-slate-950/40 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white">
              <svg className="h-5 w-5" viewBox="0 0 48 48">
                <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303C33.655 32.658 29.198 36 24 36c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.957 3.043l5.657-5.657C34.845 6.053 29.702 4 24 4 12.954 4 4 12.954 4 24s8.954 20 20 20 20-8.954 20-20c0-1.341-.138-2.651-.389-3.917z"/>
                <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 16.108 19.027 12 24 12c3.059 0 5.842 1.154 7.957 3.043l5.657-5.657C34.845 6.053 29.702 4 24 4 16.318 4 9.656 8.326 6.306 14.691z"/>
                <path fill="#4CAF50" d="M24 44c5.096 0 9.405-1.957 12.793-5.146l-6.047-5.118C28.702 35.091 26.436 36 24 36c-5.176 0-9.62-3.317-11.29-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"/>
                <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.797 2.295-2.313 4.237-4.557 5.736l.003-.002 6.047 5.118C36.369 39.174 44 34 44 24c0-1.341-.138-2.651-.389-3.917z"/>
              </svg>
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-white">Continue with Google</p>
              <p className="text-xs text-slate-400">Use a Gmail address (demo sign-in)</p>
            </div>
          </div>

          <form
            className="mt-4 space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              const res = completeGoogleSignIn(email);
              if (!res.ok) setError(res.error);
            }}
          >
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-300">Gmail address</label>
              <input
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError(null);
                }}
                placeholder="name@gmail.com"
                type="email"
                className="w-full rounded-lg border border-slate-700 bg-slate-800/50 px-4 py-2.5 text-white placeholder:text-slate-500 focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                autoFocus
                required
              />
              {error && <p className="mt-2 text-sm text-red-400">{error}</p>}
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-sky-400 to-indigo-500 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Sign in with Google
            </button>

            <p className="text-xs text-slate-500">
              Note: This is a UI-only demo sign-in for the preview build.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
