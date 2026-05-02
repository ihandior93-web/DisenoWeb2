import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Tramite } from './entities/tramite.entity';

@Injectable()
export class TramitesService {
  constructor(
    @InjectRepository(Tramite)
    private repositorio: Repository<Tramite>,
  ) {}

  crear(datos: any) {
    return this.repositorio.save(datos);
  }

  listarTodo() {
    return this.repositorio.find({ relations: ['empresa'] });
  }

  buscarPorId(id: number) {
    return this.repositorio.findOne({ where: { id }, relations: ['empresa'] });
  }

  modificar(id: number, datos: any) {
    return this.repositorio.update(id, datos);
  }

  quitar(id: number) {
    return this.repositorio.delete(id);
  }
}