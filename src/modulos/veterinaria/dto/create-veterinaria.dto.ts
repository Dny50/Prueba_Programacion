export class MascotaVacunaDto {
  nombre: string;
  peso_kg: number;
}

export class CreateVeterinariaDto {
  mascotas: MascotaVacunaDto[];
}