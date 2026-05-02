import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Empresa } from './entities/empresa.entity';

@Injectable()
export class EmpresasService {
  constructor(
    @InjectRepository(Empresa)
    private repositorio: Repository<Empresa>,
  ) {}

  crear(datos: any) {
    return this.repositorio.save(datos);
  }

  obtenerTodos() {
    return this.repositorio.find();
  }

  obtenerUno(id: number) {
    return this.repositorio.findOneBy({ id });
  }

  actualizar(id: number, datos: any) {
    return this.repositorio.update(id, datos);
  }

  eliminar(id: number) {
    return this.repositorio.delete(id);
  }
}