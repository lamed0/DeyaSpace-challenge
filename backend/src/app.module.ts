import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { SupabaseModule } from './supabase/supabase.module.js';
import { RecettesModule } from './recettes/recettes.module.js';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), SupabaseModule, RecettesModule],
})
export class AppModule {}
