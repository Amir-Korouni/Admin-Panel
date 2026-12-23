import { httpRequest } from "../../http/http.helper";
import type { LoginType } from "./schema/login.schema";
import type { RegisterType } from "./schema/register.schema";
import type { AuthType } from "./types/auth.type";

export async function signIn(data: LoginType) {
  const response = await httpRequest<AuthType>({
    method: "POST",
    data,
    url: "/Login",
  });
  return response;
}

export async function signUp(data: RegisterType) {
  const response = await httpRequest<AuthType>({
    method: "POST",
    data,
    url: "/register",
  });

  return response;
}
