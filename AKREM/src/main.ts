import { bootstrapApplication } from '@angular/platform-browser';
import { provideBrowserGlobalErrorListeners } from '@angular/core';
import { App } from './app/app';
import { appConfig } from './app/app.config';

bootstrapApplication(App, {
  providers: [
    provideBrowserGlobalErrorListeners(),
    ...appConfig.providers
  ]
}).catch((err) => console.error(err));
