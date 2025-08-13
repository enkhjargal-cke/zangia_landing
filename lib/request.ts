import axios, { AxiosRequestConfig, Method } from "axios";

export interface RequestProps<TData = unknown> {
  baseURL?: string;
  method?: Method;
  url: string;
  params?: Record<string, unknown>;
  data?: TData;
  headers?: Record<string, string>;
  timeout?: number;
}

export async function request<TResponse, TData = unknown>({
  baseURL = "https://jsonplaceholder.typicode.com",
  method = "GET",
  url,
  params,
  data,
  headers,
}: // timeout = 5000,
RequestProps<TData>): Promise<TResponse> {
  const config: AxiosRequestConfig<TData> = {
    baseURL,
    method,
    url,
    params,
    data,
    headers,
    // timeout,
  };

  const response = await axios<TResponse>(config);
  return response.data;
}
