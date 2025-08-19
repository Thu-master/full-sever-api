import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import {provideHttpClient} from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import {characterReducer} from './ngrx/onepiece/onepiece.reducer';
import * as characterEffects from './ngrx/onepiece/onepiece.effects';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import {authReducer} from './ngrx/auth/auth.reducer';
import * as authEffects from './ngrx/auth/auth.effects';
import {productReducer} from './ngrx/product/product.reducer';
import * as productEffects from './ngrx/product/product.effects';
export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(),
    provideStore({
      character: characterReducer,
      auth: authReducer,
      product: productReducer,
    }),
    provideEffects(
      characterEffects,
      authEffects,
      productEffects
    ),
    provideFirebaseApp(() => initializeApp({
      apiKey: "AIzaSyDor_v2bhetlRL7thLasNCQJAhQWkKxyKk",
      authDomain: "api-sever.firebaseapp.com",
      projectId: "api-sever",
      storageBucket: "api-sever.firebasestorage.app",
      messagingSenderId: "862003703019",
      appId: "1:862003703019:web:3584dc806998016e5ae2ae"
    })),
    provideAuth(() => getAuth()),
]
};
