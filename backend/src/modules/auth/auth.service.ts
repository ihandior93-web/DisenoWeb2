import { Injectable, UnauthorizedException, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from '../usuarios/entities/usuarios.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService implements OnModuleInit {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
  ) {}

  async onModuleInit() {
    await this.crearAdminPorDefecto();
  }

  async crearAdminPorDefecto() {
    const emailAdmin = 'admin@gmail.com';
    const usuarioExistente = await this.usuarioRepository.findOneBy({ email: emailAdmin });

    if (!usuarioExistente) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      const nuevoAdmin = this.usuarioRepository.create({
        username: 'Administrador',
        email: emailAdmin,
        password: hashedPassword,
        role: 'ADMIN',
      });
      await this.usuarioRepository.save(nuevoAdmin);
      console.log('¡Usuario Administrador por defecto creado: admin@gmail.com / admin123!');
    }
  }

  async validarUsuario(email: string, pass: string): Promise<any> {
    const usuario = await this.usuarioRepository.findOneBy({ email });
    if (!usuario) {
      throw new UnauthorizedException('Correo o contraseña incorrectos');
    }

    const esValida = await bcrypt.compare(pass, usuario.password);
    if (!esValida) {
      throw new UnauthorizedException('Correo o contraseña incorrectos');
    }

    const { password, ...result } = usuario;
    return result;
  }
}