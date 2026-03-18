import Cookies from 'js-cookie';
import { getMensaje } from '@/utils/getMensaje';
import { ValidationErrorCodes } from '@/constants/validationCodes';

export interface MesaDTO {
  idMesa: number;
  numero: number;
  capacidad: number;
  estado: string;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || '/api';

const getToken = (): string | null => {
  const token = localStorage.getItem('auth_token') || Cookies.get('auth_token');
  return token || null;
};

const handleRefresh = async (): Promise<string | null> => {
  try {
    const refreshToken = localStorage.getItem('refresh_token') || Cookies.get('refresh_token'); // ✅
    console.log('Refresh token obtenido:', refreshToken);
    
    if (!refreshToken) {
      console.log('No refresh token found');
      return null;
    }

    const companyId = localStorage.getItem('selected_company');

    const response = await fetch(`${API_URL}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        token: refreshToken,
        companyId: companyId || null
      })
    });

    console.log('Refresh response status:', response.status);
    const newData = await response.json();
    console.log('Refresh response data:', newData);

    if (response.ok) {
      const date1min = new Date(new Date().getTime() + 1 * 60 * 1000);
      Cookies.set('auth_token', newData.token, { 
        expires: date1min,
        sameSite: 'strict' 
      });
      localStorage.setItem('auth_token', newData.token);
      console.log('New auth token saved');

      const date10min = new Date(new Date().getTime() + 10 * 60 * 1000);
      Cookies.set('refresh_token', newData.refresh_token, { 
        expires: date10min,
        sameSite: 'strict' 
      });
      localStorage.setItem('refresh_token', newData.refresh_token);
      console.log('New refresh token saved');

      return newData.token;
    } else {
      console.log('Refresh failed');
      tableService.handleUnauthorized();
      return null;
    }
  } catch (error) {
    console.error(getMensaje(ValidationErrorCodes.ERROR_REFRESHING_TOKEN), error);
    tableService.handleUnauthorized();
    return null;
  }
};

export const tableService = {
  getTables: async (): Promise<MesaDTO[]> => {
    try {
      let token = getToken();
      console.log('Token obtenido:', token);
      
      if (!token) {
        throw new Error(getMensaje(ValidationErrorCodes.NO_TOKEN_FOUND));
      }

      const puntoVenta = localStorage.getItem('selected_pv');
      const companyId = localStorage.getItem('selected_company');
      
      const headers: HeadersInit = {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      };

      if (puntoVenta) {
        headers['X-Punto-Venta'] = puntoVenta;
      }

      if (companyId) {
        headers['X-Company-Id'] = companyId;
      }

      console.log('Fetching tables with headers:', headers);
      let response = await fetch(`${API_URL}/tables`, {
        method: 'GET',
        headers,
      });

      console.log('Tables response status:', response.status);

      if (response.status === 401) {
        console.log('Got 401, attempting refresh');
        const newToken = await handleRefresh();
        if (newToken) {
          console.log('Retrying tables with new token');
          headers['Authorization'] = `Bearer ${newToken}`;
          response = await fetch(`${API_URL}/tables`, {
            method: 'GET',
            headers,
          });
          console.log('Retry response status:', response.status);
        } else {
          console.log('Refresh failed, unauthorized');
          tableService.handleUnauthorized();
          return [];
        }
      }

      if (!response.ok) {
        throw new Error(getMensaje(ValidationErrorCodes.ERROR_GET_TABLES));
      }

      const data = await response.json();
      console.log('Tables data:', data);
      return data;
    } catch (error) {
      console.error(getMensaje(ValidationErrorCodes.ERROR_GET_TABLES), error);
      throw error;
    }
  },

  updateTableStatus: async (
    idMesa: number,
    nuevoEstado: number
  ): Promise<boolean> => {
    try {
      let token = getToken();
      
      if (!token) {
        throw new Error(getMensaje(ValidationErrorCodes.NO_TOKEN_FOUND));
      }

      const puntoVenta = localStorage.getItem('selected_pv');
      const companyId = localStorage.getItem('selected_company');

      const headers: HeadersInit = {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      };

      if (puntoVenta) {
        headers['X-Punto-Venta'] = puntoVenta;
      }

      if (companyId) {
        headers['X-Company-Id'] = companyId;
      }

      let response = await fetch(`${API_URL}/tables/${idMesa}/estado`, {
        method: 'PATCH',
        headers,
        body: JSON.stringify({ nuevoEstado }),
      });

      if (response.status === 401) {
        const newToken = await handleRefresh();
        if (newToken) {
          headers['Authorization'] = `Bearer ${newToken}`;
          response = await fetch(`${API_URL}/tables/${idMesa}/estado`, {
            method: 'PATCH',
            headers,
            body: JSON.stringify({ nuevoEstado }),
          });
        } else {
          tableService.handleUnauthorized();
          return false;
        }
      }

      if (!response.ok) {
        throw new Error(getMensaje(ValidationErrorCodes.ERROR_UPDATE_TABLE));
      }

      return true;
    } catch (error) {
      console.error(getMensaje(ValidationErrorCodes.ERROR_UPDATE_TABLE), error);
      throw error;
    }
  },

  handleUnauthorized: () => {
    console.log('Clearing session');
    Cookies.remove('auth_token');
    Cookies.remove('refresh_token');
    localStorage.removeItem('auth_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('user_name');
    localStorage.removeItem('user_rol');
    localStorage.removeItem('puntosVenta');
    localStorage.removeItem('selected_pv');
    localStorage.removeItem('selected_company');
    
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
  },
};