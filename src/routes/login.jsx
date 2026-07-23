import { createFileRoute, redirect } from "@tanstack/react-router";
import LoginForm from "../components/LoginForm";
import { store } from "../store";
import { getCookie } from "../utils/cookies";
import { useSelector } from "react-redux";


export const Route = createFileRoute("/login")({
    beforeLoad: () => {
    const token = store.getState().auth.token || getCookie("hireboard-token");
    if (token) {
      throw redirect({ to: "/jobs" });
    }
  },
  component: LoginPage,
 });

function LoginPage() {
  return <LoginForm />;
}