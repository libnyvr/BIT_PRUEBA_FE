import Cookies from 'js-cookie';
import { getMensaje } from '@/utils/getMensaje';
import { ValidationErrorCodes } from '@/constants/validationCodes';

const API_URL = process.env.NEXT_PUBLIC_API_URL || '/api';

export const authService = {
  login: async (username: string, password: string, companyId?: string, puntoVentaId?: string) => {
    try {
      const body: any = { username, password };

      if (companyId) body.companyId = companyId;
      if (puntoVentaId) body.puntoVentaId = puntoVentaId;

      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const data = await response.json();
      console.log('Login response:', data);
      console.log('Login status:', response.ok);

      if (!response.ok || !data.success) {
        throw new Error(data.message || getMensaje(ValidationErrorCodes.ERROR_LOGIN));
      }

      if (data.token) {
        const date1min = new Date(new Date().getTime() + 1 * 60 * 1000);
        Cookies.set('auth_token', data.token, { 
          expires: date1min,
          sameSite: 'strict' 
        });
        localStorage.setItem('auth_token', data.token);
        console.log('Auth token saved');
      }

      if (data.refresh_token) {
        const date10min = new Date(new Date().getTime() + 10 * 60 * 1000);
        Cookies.set('refresh_token', data.refresh_token, { 
          expires: date10min,
          sameSite: 'strict' 
        });
        localStorage.setItem('refresh_token', data.refresh_token);
        console.log('Refresh token saved');
      }

      if (data.user) {
        localStorage.setItem('user_name', data.user.nombre || data.user.usuario);
        localStorage.setItem('user_rol', data.user.rol || data.user.role || 'MESERA');
        localStorage.setItem('user_username', data.user.usuario || '');

        if (data.user.compania) {
          localStorage.setItem('selected_company', data.user.compania); 
          console.log('Company saved:', data.user.compania);
        }

        if (data.user.puntosVenta && data.user.puntosVenta.length > 0) {
          localStorage.setItem('puntosVenta', JSON.stringify(data.user.puntosVenta));
          if (data.user.puntosVenta.length === 1) {
            const pv = data.user.puntosVenta[0];
            const pvId = pv.id ? pv.id.toString() : pv.toString();
            const pvNombre = pv.nombre ? pv.nombre : `Sucursal ${pvId}`;
            localStorage.setItem('selected_pv', pvId);
            localStorage.setItem('sucursal_nombre', pvNombre);
          }
        }
      }

      return data;
    } catch (error: any) {
      console.error('Login error:', error);
      throw error;
    }
  },
  
  clearSession: () => {
    Cookies.remove('auth_token');
    Cookies.remove('refresh_token');
    localStorage.clear();
  },

  logout: () => {
    Cookies.remove('auth_token');
    Cookies.remove('refresh_token');
    localStorage.clear();
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
  },
};