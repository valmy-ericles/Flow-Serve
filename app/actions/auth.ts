"use server";

import { redirect } from "next/navigation";
import type { LoginState } from "./auth.types";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function login(
  _prev: LoginState,
  formData: FormData,
): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const remember = formData.get("remember") === "on";

  if (!email || !password) {
    return { error: "Preencha email e senha." };
  }
  if (!EMAIL_REGEX.test(email)) {
    return { error: "Email inválido." };
  }
  if (password.length < 6) {
    return { error: "A senha deve ter pelo menos 6 caracteres." };
  }

  // TODO: integrar com provedor de autenticação (verificar credenciais,
  // criar sessão, respeitar `remember` para definir validade do cookie).
  void remember;

  redirect("/dashboard");
}
