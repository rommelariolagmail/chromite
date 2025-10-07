import { provideHttpClient, withFetch } from '@angular/common/http';
import { ApplicationConfig } from '@angular/core';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideRouter, withEnabledBlockingInitialNavigation, withInMemoryScrolling } from '@angular/router';
import Aura from '@primeuix/themes/aura';
import { providePrimeNG } from 'primeng/config';
import { appRoutes } from './app.routes';
import { provideApollo } from 'apollo-angular';
import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client/core';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(appRoutes, withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }), withEnabledBlockingInitialNavigation()),
    provideHttpClient(withFetch()),
    provideAnimationsAsync(),
    providePrimeNG({ 
      theme: { 
        preset: Aura, 
        options: { 
          darkModeSelector: '.app-dark' 
        } 
      },
      // inputVariant: 'filled', this is 'outlined' by default, i just add it here so i can 'see' it
      // ripple: true this is disabled by default, i just add it here so i can 'see' it
    }),
    provideApollo(() => {
      return new ApolloClient({
        link: new HttpLink({
          uri: 'https://localhost:7102/graphql/',
          headers: {
            'X-Brand-Code': 'brandA',   // ✅ custom header
            'Authorization': `Bearer ${localStorage.getItem('token')}` // ✅ auth token
          },
        }),
        cache: new InMemoryCache(),
      });
    }),
  ]
};
