import { useState } from "react";
import { useLoginMutation } from "../apis/loginApi";
import { useDispatch } from "react-redux";
import { setCredentials } from "../store/authSlice";
import { useNavigate } from "@tanstack/react-router";


function LoginForm() {
  const [username, setUsername] = useState("emilys");
  const [password, setPassword] = useState("emilyspass");
  const [login, { isLoading, error, reset }] = useLoginMutation();
  const dispatch = useDispatch();
  const navigate = useNavigate();


  async function handleSubmit(event) {
    event.preventDefault();
    reset();
    // RTK Query login mutation is added in the next lesson
    console.log("Login will call API with:", { username, password });
    try {
      const data = await login({ username, password }).unwrap();
      dispatch(setCredentials(data));
      navigate({ to: "/jobs" });
    } catch {}
  }

  const errorMessage =
    typeof error?.data === "string"
      ? error.data
      : error?.data?.message || (error ? "Login failed" : null);

  return (
    <div className="mx-auto max-w-md rounded-xl border border-slate-200 bg-card p-8 shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <h2 className="text-2xl font-semibold text-ink dark:text-white">
        Sign in to HireBoard
      </h2>
      <p className="mt-2 text-sm text-muted dark:text-slate-400">
        Use the DummyJSON demo account pre-filled below.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label
            htmlFor="username"
            className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            Username
          </label>
          <input
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-brand-500 focus:ring-2 dark:border-slate-600 dark:bg-slate-950"
            autoComplete="username"
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300"
          >
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm outline-none ring-brand-500 focus:ring-2 dark:border-slate-600 dark:bg-slate-950"
            autoComplete="current-password"
          />
        </div>

        {errorMessage && (
          <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">
            {errorMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full rounded-md bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          {isLoading ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}

export default LoginForm;
