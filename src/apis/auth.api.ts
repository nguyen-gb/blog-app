import http from "@/utils/http";
import { AuthResponse, RegisterResponse } from "@/types/auth.type";

export const URL_SIGN_UP = "auth/sign-up";
export const URL_LOGIN = "auth/login";
export const URL_LOGOUT = "auth/logout";

const authApi = {
  signUp: (body: {
    email: string;
    username: string;
    fullname: string;
    password: string;
  }) => http.post<RegisterResponse>(URL_SIGN_UP, body),

  login: (body: { email: string; password: string }) =>
    http.post<AuthResponse>(URL_LOGIN, body),

  logout: () => http.get(URL_LOGOUT),
};

export default authApi;
