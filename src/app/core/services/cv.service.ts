import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Shared } from '../shared';
import { Injectable } from '@angular/core';
import { Cv } from '../interfaces/cv.interface';
import { ApiResponse } from '../interfaces/api-response.interface';
@Injectable({ providedIn: 'root' })
export class CvService {
  constructor(private http: HttpClient) {}

  async createCv(cvData: Cv, html: string): Promise<any> {
    const body = {
      cvData: cvData,
      html: html,
    };

    const res = await firstValueFrom(
      this.http.post<Cv>(`${Shared.API}${Shared.CREATE_CV}`, body),
    );

    return res;
  }

  async getAllCVsByUserId(userId: string): Promise<Cv[]> {
    const res = await firstValueFrom(
      this.http.get<Cv[]>(`${Shared.API}${Shared.All_CV}/${userId}`),
    );
    return res;
  }

  async deleteCV(cvId: string, file: string): Promise<ApiResponse<Cv>> {
    const res = await firstValueFrom(
      this.http.post<ApiResponse<Cv>>(
        `${Shared.API}${Shared.DELETE_CV}/${cvId}`,
        { file },
      ),
    );
    return res;
  }

  async uploadAndtranslateCv(file: File): Promise<ApiResponse<any>> {
    const formData = new FormData();
    formData.append('file', file);
    const res = await firstValueFrom(
      this.http.post<ApiResponse<any>>(
        `${Shared.API}${Shared.TRANSLATE_CV}`,
        formData,
      ),
    );
    return res;
  }
}
