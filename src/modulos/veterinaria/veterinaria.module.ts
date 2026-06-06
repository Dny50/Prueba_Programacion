import { Module } from '@nestjs/common';
import { VeterinariaService } from './veterinaria.service';
import { VeterinariaController } from './veterinaria.controller';

@Module({
  controllers: [VeterinariaController],
  providers: [VeterinariaService],
})
export class VeterinariaModule {}
