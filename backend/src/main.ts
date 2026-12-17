import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { NestFactory } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import type { NextFunction, Request, Response } from 'express';
import { AppModule } from './app.module.js';
import { configurerApp } from './configurer-app.js';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  configurerApp(app);

  // Single-server mode (npm start): also serve the built React app (frontend/dist).
  const dossierSite = join(import.meta.dirname, '..', '..', 'frontend', 'dist');
  if (existsSync(dossierSite)) {
    app.useStaticAssets(dossierSite);
    // Any other page (/login, a reload on /...) gets index.html so React Router can handle it.
    app.use((req: Request, res: Response, next: NextFunction) => {
      if (req.method !== 'GET' || req.path.startsWith('/api')) return next();
      res.sendFile(join(dossierSite, 'index.html'), (erreur) => erreur && next());
    });
  }

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
