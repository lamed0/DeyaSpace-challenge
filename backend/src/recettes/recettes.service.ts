import { Injectable, InternalServerErrorException, Logger, NotFoundException } from '@nestjs/common';
import { SupabaseService } from '../supabase/supabase.service.js';
import type { CreateRecetteDto } from './dto/create-recette.dto.js';
import type { Recette } from './recette.js';

@Injectable()
export class RecettesService {
  private readonly logger = new Logger(RecettesService.name);

  constructor(private readonly supabase: SupabaseService) {}

  async findAll(): Promise<Recette[]> {
    const { data, error } = await this.supabase.client
      .from('recettes')
      .select('*')
      .order('id');
    if (error) {
      this.logger.error(`Supabase (liste) : ${error.message}`);
      throw new InternalServerErrorException('Impossible de lire les recettes.');
    }
    return data;
  }

  async findOne(id: number): Promise<Recette> {
    const { data, error } = await this.supabase.client
      .from('recettes')
      .select('*')
      .eq('id', id)
      .maybeSingle();
    if (error) {
      this.logger.error(`Supabase (lecture) : ${error.message}`);
      throw new InternalServerErrorException('Impossible de lire la recette.');
    }
    if (!data) throw new NotFoundException('Recette introuvable.');
    return data;
  }

  async create(dto: CreateRecetteDto): Promise<Recette> {
    const { data, error } = await this.supabase.client
      .from('recettes')
      .insert(dto)
      .select()
      .single();
    if (error) {
      this.logger.error(`Supabase (ajout) : ${error.message}`);
      throw new InternalServerErrorException("Impossible d'enregistrer la recette.");
    }
    return data;
  }
}
