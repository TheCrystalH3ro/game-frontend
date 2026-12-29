import { ApplicationConfig, provideBrowserGlobalErrorListeners, isDevMode } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { mockAuthInterceptor } from './core/auth/mock-auth.interceptor';
import { authInterceptor } from './core/auth/auth.interceptor';
import { debugProviders } from './testing/providers.debug';
import { errorInterceptor } from './core/api/error.interceptor';
import { TranslocoHttpLoader } from './transloco-loader';
import { provideTransloco } from '@jsverse/transloco';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withInterceptors([mockAuthInterceptor, authInterceptor, errorInterceptor])),
    ...debugProviders,
    provideHttpClient(),
    provideTransloco({
      config: {
        availableLangs: ['sk', 'en', 'zh'],
        defaultLang: 'sk',
        // Remove this option if your application doesn't support changing language in runtime.
        reRenderOnLangChange: true,
        prodMode: !isDevMode(),
      },
      loader: TranslocoHttpLoader,
    }),
  ],
};
