import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { Shared } from '../shared';
import { AuthService } from './auth.service';
import { IUser } from '../interfaces/user.interface';
import { UserStatistics } from '../interfaces/userstat.interface';
@Injectable({ providedIn: 'root' })
export class UserService {
  constructor(private http: HttpClient) {}

  async getUserProfile(): Promise<IUser> {
    const token = this.getToken();
    if (!token) {
      throw new Error('No token found');
    }
    var user = this.decodeToken(token);
    return user;
  }

  async getCurrentUserId(): Promise<string> {
    const user = await this.getUserProfile();

    if (!user) {
      throw new Error('Utilisateur non connecté.');
    }

    return user.id;
  }

  async getUserStatistics(userId: string): Promise<any> {
    const res = await firstValueFrom(
      this.http.get<UserStatistics>(
        `${Shared.API}${Shared.STAT_USER}/${userId}`,
      ),
    );

    console.log('User statistics response:', res);

    return res;
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  decodeToken(token: string): any {
    try {
      const payload = token.split('.')[1];
      const decodedPayload = atob(payload);
      return JSON.parse(decodedPayload);
    } catch (error) {
      console.error('Error decoding token:', error);
      return null;
    }
  }
}
