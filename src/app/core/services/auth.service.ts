import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {
  Auth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  User,
} from '@angular/fire/auth';
import { Shared } from '../shared';
import {
  BehaviorSubject,
  catchError,
  firstValueFrom,
  map,
  Observable,
  tap,
  throwError,
} from 'rxjs';
import { jwtDecode } from 'jwt-decode';
import { AuthResponse, IUser, Provider } from '../interfaces/user.interface';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(
    private auth: Auth,
    private http: HttpClient,
  ) {}

  async register(user: IUser): Promise<any> {
    const payload = { user };
    const response = await firstValueFrom(
      this.http.post<AuthResponse>(`${Shared.API}${Shared.REGISTER}`, payload, {
        observe: 'response',
      }),
    );
    return response;
  }

  async loginWithEmailAndPassword(
    email: string,
    password: string,
  ): Promise<any> {
    const payload = {
      email,
      password,
      provider: 'local', // obligatoire
    };

    const res = await firstValueFrom(
      this.http.post<AuthResponse>(`${Shared.API}${Shared.LOGIN}`, payload),
    );

    // 🔐 Decode token
    const decoded = jwtDecode<any>(res.token);

    const user = {
      email: decoded.email,
      first_name: decoded.first_name,
      last_name: decoded.last_name,
      username: decoded.username,
      provider: Provider.local,
    };
    localStorage.setItem('token', res.token);

    return res.token;
  }

  async loginWithGoogle(): Promise<any> {
    try {
      // 1️⃣ Firebase Google login
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(this.auth, provider);

      // 2️⃣ Payload backend
      const payload = {
        email: result.user.email,
        provider: 'google',
        provider_id: result.user.uid,
        avatar_url: result.user.photoURL,
        full_name: result.user.displayName || '',
      };

      // 3️⃣ Appel backend
      const response: any = await firstValueFrom(
        this.http.post(`${Shared.API}${Shared.LOGIN}`, payload),
      );

      // 4️⃣ Récupérer user + token du backend
      const backendUser = response.user;
      const token = response.token;

      if (!backendUser || !token) throw new Error('Backend login failed');

      // 5️⃣ Persistance
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(backendUser));

      return backendUser;
    } catch (error) {
      console.error('Google login error', error);
      return null;
    }
  }

  // =========================
  // 🔁 Reset password - envoi OTP
  // =========================
  async resetPassword(email: string): Promise<any> {
    try {
      const response = await firstValueFrom(
        this.http.post(
          `${Shared.API}${Shared.RESET_PASSWORD}`,
          { email },
          { observe: 'response' },
        ),
      );
      return response;
    } catch (error: any) {
      console.error('Reset password error', error);
      throw error?.error || { message: 'Reset password failed' };
    }
  }

  // =========================
  // 🔐 Vérifier OTP
  // =========================
  async controlOTP(email: string, otp: string): Promise<any> {
    try {
      const response = await firstValueFrom(
        this.http.post(
          `${Shared.API}${Shared.CONTROL_OTP}`,
          { email, otp },
          { observe: 'response' },
        ),
      );
      return response;
    } catch (error: any) {
      console.error('Control OTP error', error);
      throw error?.error || { message: 'OTP verification failed' };
    }
  }

  // =========================
  // 🔁 Renvoyer OTP
  // =========================
  // async resendOTP(email: string): Promise<any> {
  //   try {
  //     const response = await firstValueFrom(
  //       this.http.post(`${Shared.API}/auth/resend-otp`, { email })
  //     );
  //     return response;
  //   } catch (error: any) {
  //     console.error('Resend OTP error', error);
  //     throw error?.error || { message: 'Resend OTP failed' };
  //   }
  // }

  // =========================
  // 🔐 Confirmer reset password
  // =========================
  async confirmReset(
    email: string,
    otp: string,
    newPassword: string,
  ): Promise<any> {
    try {
      const response = await firstValueFrom(
        this.http.post(
          `${Shared.API}${Shared.CONFIRM_RESET_PASSWORD}`,
          {
            email,
            otp,
            newPassword,
          },
          { observe: 'response' },
        ),
      );
      return response;
    } catch (error: any) {
      console.error('Confirm reset error', error);
      throw error?.error || { message: 'Password reset failed' };
    }
  }

  logout(): void {
    localStorage.removeItem('token');
  }
}
