import { ValidationPipe, type INestApplication } from '@nestjs/common';

// Settings shared by the normal server (main.ts) and the Vercel function (serverless.ts).
export function configurerApp(app: INestApplication) {
  // All API routes live under /api, the rest of the address space belongs to the React site.
  app.setGlobalPrefix('api');
  // Only needed when the site is hosted on another address than the API.
  if (process.env.FRONTEND_URL) app.enableCors({ origin: process.env.FRONTEND_URL });
  // Validates DTOs and rejects unknown fields.
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
}
