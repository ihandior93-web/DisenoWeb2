import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Pago } from './entities/pago.entity';

@Injectable()
export class PagosService {
  constructor(
    @InjectRepository(Pago)
    private readonly repositorio: Repository<Pago>,
  ) {}

  crear(datos: any) {
    return this.repositorio.save(datos);
  }

  obtenerTodos() {
    return this.repositorio.find({ relations: ['tramite'] });
  }

  obtenerUno(id: number) {
    return this.repositorio.findOne({ where: { id }, relations: ['tramite'] });
  }

  actualizar(id: number, datos: any) {
    return this.repositorio.update(id, datos);
  }

  eliminar(id: number) {
    return this.repositorio.delete(id);
  }
}