import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { TranslateLoader, provideTranslateService } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { routes } from './app.routes';
import { HttpClient, provideHttpClient } from '@angular/common/http';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
export function HttpLoaderFactory(http: HttpClient) {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json');
}
export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(),
    provideTranslateService({
      defaultLanguage: 'fr',
      loader: {
        provide: TranslateLoader,
        useFactory: HttpLoaderFactory,
        deps: [HttpClient],
      },
    }),
    // provideFirebaseApp(() =>
    //   initializeApp({
    //     projectId: 'goldencv-2f20a',
    //     appId: '1:196305658692:web:3ac118386260aab1c3ed11',
    //     storageBucket: 'goldencv-2f20a.firebasestorage.app',
    //     apiKey: 'AIzaSyCYw9bf5AK6QicR3t25MBptYxL7A_mm7kI',
    //     authDomain: 'goldencv-2f20a.firebaseapp.com',
    //     messagingSenderId: '196305658692',
    //     measurementId: 'G-FTHY0YJCDG',
    //     // projectNumber: '196305658692',
    //     // version: '2',
    //   })
    // ),
    // provideAuth(() => getAuth()),

    //provideAnimationsAsync(),
    provideFirebaseApp(() =>
      initializeApp({
        projectId: 'goldencv-2f20a',
        appId: '1:196305658692:web:3ac118386260aab1c3ed11',
        storageBucket: 'goldencv-2f20a.firebasestorage.app',
        apiKey: 'AIzaSyCYw9bf5AK6QicR3t25MBptYxL7A_mm7kI',
        authDomain: 'goldencv-2f20a.firebaseapp.com',
        messagingSenderId: '196305658692',
        measurementId: 'G-FTHY0YJCDG',
      })
    ),
    provideAuth(() => getAuth()),
  ],
};
