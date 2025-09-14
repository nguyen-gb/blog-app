import axios, { AxiosError, type AxiosInstance } from "axios";

import { URL_LOGIN, URL_LOGOUT } from "@/apis/auth.api";
import config from "@/constants/config";
import { clearLS, setProfileToLS } from "@/utils/auth";

export class Http {
  instance: AxiosInstance;

  constructor() {
    this.instance = axios.create({
      baseURL: config.baseUrl,
      timeout: 10000,
      headers: {
        "Content-Type": "application/json",
      },
      withCredentials: true,
    });
    this.instance.interceptors.request.use(
      (config) => {
        return config;
      },
      (error: AxiosError) => {
        return Promise.reject(error);
      }
    );

    this.instance.interceptors.response.use(
      (response) => {
        const { url } = response.config;

        if (url === URL_LOGIN) {
          const data = response.data;
          setProfileToLS(data.data);
        } else if (url === URL_LOGOUT) {
          clearLS();
        }

        return response;
      },
      (error: AxiosError) => {
        return Promise.reject(error);
      }
    );
  }
}

const http = new Http().instance;
export default http;
