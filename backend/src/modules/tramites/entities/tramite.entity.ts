import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Empresa } from '../../empresas/entities/empresa.entity';

@Entity()
export class Tramite {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  empresaId!: number;

  @Column({
    type: 'enum',
    enum: ['EN PROCESO', 'TERMINADO', 'DECLARADO', 'PARA COBRO', 'COBRADO', 'ARCHIVO', 'INACTIVO'],
    default: 'EN PROCESO'
  })
  estado!: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  fecha!: Date;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  monto!: number;

  @ManyToOne(() => Empresa, (empresa) => empresa.tramites)
  empresa?: Empresa;
}