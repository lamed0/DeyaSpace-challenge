import { Body, Controller, Get, Param, ParseIntPipe, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard.js';
import { CreateRecetteDto } from './dto/create-recette.dto.js';
import { RecettesService } from './recettes.service.js';

@Controller('recettes')
export class RecettesController {
  constructor(private readonly recettesService: RecettesService) {}

  @Get()
  findAll() {
    return this.recettesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.recettesService.findOne(id);
  }

  // Only logged-in users can add a recipe.
  @Post()
  @UseGuards(AuthGuard)
  create(@Body() dto: CreateRecetteDto) {
    return this.recettesService.create(dto);
  }
}
