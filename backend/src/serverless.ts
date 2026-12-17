import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import express from 'express';
import { AppModule } from './app.module.js';
import { configurerApp } from './configurer-app.js';

// Vercel runs the API as a function: the Nest app is created once, then reused by later requests.
let serveur: ReturnType<typeof express> | undefined;

export async function obtenirServeur() {
  if (!serveur) {
    const expressApp = express();
    const app = await NestFactory.create(AppModule, new ExpressAdapter(expressApp));
    configurerApp(app);
    await app.init();
    serveur = expressApp;
  }
  return serveur;
}
