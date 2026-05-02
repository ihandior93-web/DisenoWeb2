import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Tramite } from '../../tramites/entities/tramite.entity';

@Entity()
export class Pago {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  monto!: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  fecha!: Date;

  @Column()
  tramiteId!: number;

  @ManyToOne(() => Tramite, (tramite) => tramite.id)
  tramite?: Tramite;
}