"use client";

import { useActionState } from "react";
import { login } from "./actions";

export default function LoginForm() {
  const [state, action, pending] = useActionState(login, undefined);
  return (
    <form action={action} className="mx-auto mt-10 max-w-sm space-y-4">
      <input className="field" type="password" name="passcode" placeholder="Family passcode" autoComplete="current-password" required />
      {state?.error && <p className="text-center text-rose-deep">{state.error}</p>}
      <button className="btn btn-solid w-full" disabled={pending}>
        {pending ? "Checking…" : "Enter"}
      </button>
    </form>
  );
}
