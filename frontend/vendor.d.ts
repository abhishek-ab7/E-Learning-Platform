declare module 'axios' {
  export interface AxiosRequestHeaders {
    [key: string]: string;
  }
  export interface InternalAxiosRequestConfig {
    headers: AxiosRequestHeaders;
    _retry?: boolean;
    [key: string]: any;
  }
  export interface AxiosResponse<T = any> {
    data: T;
    status: number;
    statusText: string;
    headers: any;
    config: InternalAxiosRequestConfig;
    request?: any;
  }
  export interface AxiosError<T = any> extends Error {
    config?: InternalAxiosRequestConfig;
    code?: string;
    request?: any;
    response?: AxiosResponse<T>;
    isAxiosError: boolean;
    toJSON: () => object;
  }
  export interface AxiosInterceptorManager<V> {
    use(onFulfilled?: (value: V) => V | Promise<V>, onRejected?: (error: any) => any): number;
    eject(id: number): void;
  }
  export interface AxiosInstance {
    interceptors: {
      request: AxiosInterceptorManager<InternalAxiosRequestConfig>;
      response: AxiosInterceptorManager<AxiosResponse>;
    };
    post<T = any, R = AxiosResponse<T>>(url: string, data?: any, config?: any): Promise<R>;
    (config: any): Promise<any>;
  }
  export interface AxiosStatic extends AxiosInstance {
    create(config?: any): AxiosInstance;
  }
  const axios: AxiosStatic;
  export default axios;
}

declare module 'zustand' {
  export function create<T>(): (creator: any) => import('zustand').UseBoundStore<import('zustand').StoreApi<T>>;
  export interface StoreApi<T> {
    setState: (partial: T | Partial<T> | ((state: T) => T | Partial<T>), replace?: boolean) => void;
    getState: () => T;
    subscribe: (listener: (state: T, prevState: T) => void) => () => void;
    destroy: () => void;
  }
  export type UseBoundStore<S extends StoreApi<any>> = {
    (): ExtractState<S>;
    <U>(selector: (state: ExtractState<S>) => U, equals?: (a: U, b: U) => boolean): U;
  } & S;
  export type ExtractState<S> = S extends { getState: () => infer T } ? T : never;
}

declare module 'zustand/middleware' {
  export function persist<T>(
    config: (set: any, get: any, api: any) => T,
    options: any
  ): (set: any, get: any, api: any) => T;
}
