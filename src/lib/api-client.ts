import { env } from '@/env'

export interface ApiClientOptions {
  timeout?: number
  headers?: Record<string, string>
}

export enum ApiErrorType {
  Network = 'NETWORK',
  Timeout = 'TIMEOUT',
  Server = 'SERVER',
  Client = 'CLIENT',
  Unknown = 'UNKNOWN',
}

export class ApiRequestError extends Error {
  status: number
  type: ApiErrorType
  constructor(message: string, status: number, type?: ApiErrorType) {
    super(message)
    this.name = 'ApiRequestError'
    this.status = status
    this.type =
      type ??
      (status >= 500
        ? ApiErrorType.Server
        : status >= 400
          ? ApiErrorType.Client
          : ApiErrorType.Unknown)
  }
}

async function request<T>(
  baseUrl: string,
  path: string,
  init: RequestInit,
  options: ApiClientOptions
): Promise<T> {
  const timeout = options.timeout ?? env.API_TIMEOUT_MS
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeout)

  const url = `${baseUrl}${path}`
  const headers: Record<string, string> = {
    ...options.headers,
    ...(init.headers as Record<string, string>),
  }

  try {
    const response = await fetch(url, {
      ...init,
      headers,
      signal: controller.signal,
    })

    if (!response.ok) {
      let message = response.statusText
      try {
        const body = await response.json()
        if (body?.message) message = body.message
      } catch {
        // use statusText if body is not JSON
      }
      throw new ApiRequestError(message, response.status)
    }

    return response.json() as Promise<T>
  } catch (error) {
    // Differentiate error types for better user-facing messages
    if (error instanceof ApiRequestError) {
      throw error
    }

    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new ApiRequestError('Request timed out', 0, ApiErrorType.Timeout)
    }

    if (error instanceof TypeError && error.message === 'Failed to fetch') {
      throw new ApiRequestError(
        'Network error — check your connection',
        0,
        ApiErrorType.Network
      )
    }

    throw new ApiRequestError(
      error instanceof Error ? error.message : 'Unknown error',
      0,
      ApiErrorType.Unknown
    )
  } finally {
    clearTimeout(timer)
  }
}

export interface ApiClient {
  get<T>(path: string, options?: ApiClientOptions): Promise<T>
  post<T>(path: string, body?: unknown, options?: ApiClientOptions): Promise<T>
  put<T>(path: string, body?: unknown, options?: ApiClientOptions): Promise<T>
  patch<T>(path: string, body?: unknown, options?: ApiClientOptions): Promise<T>
  delete<T>(path: string, options?: ApiClientOptions): Promise<T>
}

export function createApiClient(
  baseUrl: string,
  defaultOptions: ApiClientOptions = {}
): ApiClient {
  const opts = defaultOptions

  return {
    get: <T>(path: string, options: ApiClientOptions = {}) =>
      request<T>(baseUrl, path, { method: 'GET' }, { ...opts, ...options }),

    post: <T>(path: string, body?: unknown, options: ApiClientOptions = {}) =>
      request<T>(
        baseUrl,
        path,
        {
          method: 'POST',
          body: body !== undefined ? JSON.stringify(body) : undefined,
          headers: { 'Content-Type': 'application/json' },
        },
        { ...opts, ...options }
      ),

    put: <T>(path: string, body?: unknown, options: ApiClientOptions = {}) =>
      request<T>(
        baseUrl,
        path,
        {
          method: 'PUT',
          body: body !== undefined ? JSON.stringify(body) : undefined,
          headers: { 'Content-Type': 'application/json' },
        },
        { ...opts, ...options }
      ),

    patch: <T>(path: string, body?: unknown, options: ApiClientOptions = {}) =>
      request<T>(
        baseUrl,
        path,
        {
          method: 'PATCH',
          body: body !== undefined ? JSON.stringify(body) : undefined,
          headers: { 'Content-Type': 'application/json' },
        },
        { ...opts, ...options }
      ),

    delete: <T>(path: string, options: ApiClientOptions = {}) =>
      request<T>(baseUrl, path, { method: 'DELETE' }, { ...opts, ...options }),
  }
}

export const apiClient = createApiClient(env.API_BASE_URL)
