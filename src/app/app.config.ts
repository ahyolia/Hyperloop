import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient()
  ]
};

export class AppConfig {
  selectedLang = 'fr';

  changeLang(lang: string) {
    // Utilise le service i18n ou Angular i18n pour changer la langue
    // Exemple avec ngx-translate :
    // this.translateService.use(lang);
    // Pour Angular i18n natif, recharge la page avec le locale :
    window.location.href = '/' + lang + window.location.pathname;
  }
}
