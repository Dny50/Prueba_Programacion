import { Injectable } from '@nestjs/common';

@Injectable()
export class VeterinariaService {
  
 
  procesarVacunas(createVeterinariaDto: any) {
  
    const mascotas = createVeterinariaDto.mascotas || [];
    
    let total_cobro = 0;
    const detalle: any[] = [];

 
    for (let i = 0; i < mascotas.length; i++) {
      const mascota = mascotas[i];
      let costo = 0;

   
      if (mascota.peso_kg <= 5) {
        costo = 8.00;
      } else if (mascota.peso_kg > 5 && mascota.peso_kg <= 15) {
        costo = 12.00;
      } else if (mascota.peso_kg > 15) {
        costo = 18.00;
      }

      total_cobro += costo;

      
      detalle.push({
        nombre: mascota.nombre,
        peso_kg: mascota.peso_kg,
        costo_vacuna: costo
      });
    }

    return {
      total_mascotas: mascotas.length,
      total_cobro: parseFloat(total_cobro.toFixed(2)),
      detalle
    };
  }

  
  procesarAgenda(minutosDisponibles: number, duracionesStr: string) {
    let tiempoRestante = minutosDisponibles;
    
    if (!duracionesStr) {
      return { consultas_agendadas: 0, minutos_libres: minutosDisponibles, detalle: [] };
    }

    const listaDuraciones = duracionesStr.split(',').map(num => parseInt(num.trim(), 10));

    let consultas_agendadas = 0;
    const detalle: any[] = [];
    let i = 0;

    while (i < listaDuraciones.length) {
      const duracionConsulta = listaDuraciones[i];

      if (duracionConsulta > tiempoRestante) {
        break; 
      }

      tiempoRestante -= duracionConsulta;
      consultas_agendadas++;
      
      detalle.push({
        consulta_numero: consultas_agendadas,
        duracion: duracionConsulta,
      });

      i++;
    }

    return {
      consultas_agendadas,
      minutos_libres: tiempoRestante,
      detalle
    };
  }
}