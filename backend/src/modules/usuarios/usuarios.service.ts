import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from './entities/usuarios.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private readonly repositorio: Repository<Usuario>,
  ) {}

async registrar(datos: any) {
    const saltRounds = 10;
    datos.password = await bcrypt.hash(datos.password, saltRounds);
    
    if (!datos.role) {
      datos.role = 'USER';
    }
    return this.repositorio.save(datos);
  }

  mostrarTodos() {
    return this.repositorio.find();
  }

  buscarUsuario(id: number) {
    return this.repositorio.findOneBy({ id });
  }

  async editar(id: number, datos: any) {
    if (datos.password) {
      const saltRounds = 10;
      datos.password = await bcrypt.hash(datos.password, saltRounds);
    }
    return this.repositorio.update(id, datos);
  }

  borrar(id: number) {
    return this.repositorio.delete(id);
  }
}