'use client';
import Cookies from 'js-cookie';
import { logger } from '@/utils/logger';
import { authService } from '@/services/authService';
import { getMensaje } from '@/utils/getMensaje';
import { ValidationErrorCodes } from '@/constants/validationCodes';

const API_URL = process.env.NEXT_PUBLIC_API_URL || '/api';
const HEADER_PUNTO_VENTA = 'X-Punto-Venta';
function getAccessToken(): string | null {
  return Cookies.get('auth_token') || localStorage.getItem('auth_token') || null;
}

function getRefreshToken(): string | null {
  return Cookies.get('refresh_token') || localStorage.getItem('refresh_token') || null;
}

function getPuntoVenta(): string | null {
  return localStorage.getItem('selected_pv') || null;
}

function saveTokens(accessToken: string, refreshToken?: string): void {
  Cookies.set('auth_token', accessToken, { expires: 1 / 96, sameSite: 'strict' });
  localStorage.setItem('auth_token', accessToken);

  if (refreshToken) {
    Cookies.set('refresh_token', refreshToken, { expires: 1 / 3, sameSite: 'strict' });
    localStorage.setItem('refresh_token', refreshToken);
  }
}

function generateCorrelationId(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}
let isRefreshing = false;
type RefreshSubscriber = { resolve: (token: string) => void; reject: (err: Error) => void };
let refreshSubscribers: RefreshSubscriber[] = [];

function subscribeToRefresh(): Promise<string> {
  return new Promise((resolve, reject) => {
    refreshSubscribers.push({ resolve, reject });
  });
}

function notifySubscribers(newToken: string | null, error: Error | null = null): void {
  refreshSubscribers.forEach(({ resolve, reject }) => {
    if (error || !newToken) reject(error ?? new Error(getMensaje(ValidationErrorCodes.SESION_EXPIRADA_TURNO)));
    else resolve(newToken);
  });
  refreshSubscribers = [];
}
async function doRefresh(): Promise<string> {
  const refreshToken = getRefreshToken();

  if (!refreshToken) {
    throw new Error(getMensaje(ValidationErrorCodes.SESION_EXPIRADA_TURNO));
  }

  const response = await fetch(`${API_URL}/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refresh_token: refreshToken }),
  });

  if (!response.ok) {
    throw new Error(getMensaje(ValidationErrorCodes.SESION_EXPIRADA_TURNO));
  }

  const data = await response.json();
  const newAccessToken: string = data.token ?? data.access_token;
  const newRefreshToken: string | undefined = data.refresh_token;

  if (!newAccessToken) {
    throw new Error(getMensaje(ValidationErrorCodes.SESION_EXPIRADA_TURNO));
  }

  saveTokens(newAccessToken, newRefreshToken);
  return newAccessToken;
}
type ApiClientOptions = RequestInit & {
  absoluteUrl?: boolean;
};

export async function apiClient(
  endpoint: string,
  opts: ApiClientOptions = {}
): Promise<Response> {
  const { absoluteUrl, headers: customHeaders, ...restOpts } = opts;

  const url = absoluteUrl ? endpoint : `${API_URL}${endpoint}`;
  const correlationId = generateCorrelationId();
  const accessToken = getAccessToken();
  const puntoVenta = getPuntoVenta();

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'X-Correlation-ID': correlationId,
    ...(customHeaders as Record<string, string>),
  };

  if (accessToken) {
    headers['Authorization'] = `Bearer ${accessToken}`;
  }

  if (puntoVenta) {
    headers[HEADER_PUNTO_VENTA] = puntoVenta;
  }

  const response = await fetch(url, { ...restOpts, headers });

  if (response.status !== 401) {
    return response;
  }

  logger.warn({ url, correlationId }, 'apiClient: 401 detectado');

  if (isRefreshing) {
    logger.info('apiClient: refresh en curso — peticion encolada');
    try {
      const newToken = await subscribeToRefresh();
      return fetch(url, {
        ...restOpts,
        headers: { ...headers, Authorization: `Bearer ${newToken}` },
      });
    } catch {
      throw new Error(getMensaje(ValidationErrorCodes.SESION_EXPIRADA_TURNO));
    }
  }

  isRefreshing = true;
  logger.info({ correlationId }, 'apiClient: iniciando refresh');

  try {
    const newToken = await doRefresh();

    isRefreshing = false;
    notifySubscribers(newToken);
    logger.info('apiClient: refresh exitoso');

    return fetch(url, {
      ...restOpts,
      headers: { ...headers, Authorization: `Bearer ${newToken}` },
    });
  } catch (err) {
    isRefreshing = false;
    notifySubscribers(null, err as Error);
    logger.error({ err }, 'apiClient: refresh fallido — cerrando sesion');

    authService.clearSession();
    window.location.href = '/login?razon=turno';

    throw new Error(getMensaje(ValidationErrorCodes.SESION_EXPIRADA_TURNO));
  }
}
apiClient.get = (endpoint: string, opts?: ApiClientOptions) =>
  apiClient(endpoint, { ...opts, method: 'GET' });

apiClient.post = <T>(endpoint: string, body: T, opts?: ApiClientOptions) =>
  apiClient(endpoint, { ...opts, method: 'POST', body: JSON.stringify(body) });

apiClient.put = <T>(endpoint: string, body: T, opts?: ApiClientOptions) =>
  apiClient(endpoint, { ...opts, method: 'PUT', body: JSON.stringify(body) });

apiClient.patch = <T>(endpoint: string, body: T, opts?: ApiClientOptions) =>
  apiClient(endpoint, { ...opts, method: 'PATCH', body: JSON.stringify(body) });

apiClient.delete = (endpoint: string, opts?: ApiClientOptions) =>
  apiClient(endpoint, { ...opts, method: 'DELETE' });