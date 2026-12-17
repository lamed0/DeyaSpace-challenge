import { Module } from '@nestjs/common';
import { RecettesController } from './recettes.controller.js';
import { RecettesService } from './recettes.service.js';

@Module({
  controllers: [RecettesController],
  providers: [RecettesService],
})
export class RecettesModule {}
