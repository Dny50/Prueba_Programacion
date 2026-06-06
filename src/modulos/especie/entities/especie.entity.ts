import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Mascota } from '../../mascota/entities/mascota.entity';

@Entity('especies')
export class Especie {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  nombre: string;

  @OneToMany(() => Mascota, (mascota) => mascota.especie)
  mascotas: Mascota[];
}