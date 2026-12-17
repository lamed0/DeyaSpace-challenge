import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import ws from 'ws';

// Cleans a pasted setting: removes spaces, quotes and a leading "NAME=",
// so  SUPABASE_URL="https://xxx.supabase.co"  still works if it was pasted whole into a dashboard.
function nettoyer(nom: string, valeur: string | undefined): string | undefined {
  let resultat = valeur?.trim();
  if (resultat?.startsWith(`${nom}=`)) resultat = resultat.slice(nom.length + 1).trim();
  return resultat?.replace(/^["']|["']$/g, '');
}

// One Supabase client for the whole backend.
// It uses the service-role key, which must never leave the backend.
@Injectable()
export class SupabaseService {
  readonly client: SupabaseClient;

  constructor(config: ConfigService) {
    const url = nettoyer('SUPABASE_URL', config.get<string>('SUPABASE_URL'));
    const key = nettoyer('SUPABASE_SERVICE_ROLE_KEY', config.get<string>('SUPABASE_SERVICE_ROLE_KEY'));
    if (!url || !key) {
      throw new Error('SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required (see .env.example).');
    }
    this.client = createClient(url, key, {
      auth: { persistSession: false },
      // Node 20 has no built-in WebSocket, which supabase-js needs.
      realtime: { transport: ws as never },
    });
  }
}
