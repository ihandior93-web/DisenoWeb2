import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Tramite } from '../../tramites/entities/tramite.entity';

@Entity()
export class Empresa {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  nombre!: string;

  @Column({ nullable: true })
  nit?: string;

  @OneToMany(() => Tramite, (tramite) => tramite.empresa)
  tramites?: Tramite[];
}