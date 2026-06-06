import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Especie } from '../../especie/entities/especie.entity';

@Entity('mascotas')
export class Mascota {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column({ unique: true })
  chip: string;

  @Column('decimal', { precision: 5, scale: 2 })
  peso: number;

  @Column('int')
  edad: number;

  @Column({ default: false })
  vacunada: boolean;


  @ManyToOne(() => Especie, (especie) => especie.mascotas, { onDelete: 'RESTRICT' })
  especie: Especie;
}