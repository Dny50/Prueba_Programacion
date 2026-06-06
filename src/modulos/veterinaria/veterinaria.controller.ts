import { Controller, Post, Get, Body, Query } from '@nestjs/common';
import { VeterinariaService } from './veterinaria.service';
import { CreateVeterinariaDto } from './dto/create-veterinaria.dto';


@Controller('api/vet')
export class VeterinariaController {
  constructor(private readonly veterinariaService: VeterinariaService) {}

 
  @Post('vacunas')
  crearVacunacion(@Body() createVeterinariaDto: CreateVeterinariaDto) {
    return this.veterinariaService.procesarVacunas(createVeterinariaDto);
  }

  
  @Get('agenda')
  obtenerAgenda(
    @Query('minutos_disponibles') minutosDisponibles: string,
    @Query('duraciones') duraciones: string,
  ) {
    const minutes = parseInt(minutosDisponibles, 10) || 0;
    return this.veterinariaService.procesarAgenda(minutes, duraciones);
  }
}