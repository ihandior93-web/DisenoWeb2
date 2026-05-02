import { Controller, Get, Post, Body, Put, Param, Delete } from '@nestjs/common';
import { UsuariosService } from './usuarios.service';

@Controller('usuarios')
export class UsuariosController {
  constructor(private readonly servicio: UsuariosService) {}

  @Post()
  registrar(@Body() datos: any) {
    return this.servicio.registrar(datos);
  }

  @Get()
  mostrarTodos() {
    return this.servicio.mostrarTodos();
  }

  @Get(':id')
  buscarUsuario(@Param('id') id: string) {
    return this.servicio.buscarUsuario(+id);
  }

  @Put(':id')
  editar(@Param('id') id: string, @Body() datos: any) {
    return this.servicio.editar(+id, datos);
  }

  @Delete(':id')
  borrar(@Param('id') id: string) {
    return this.servicio.borrar(+id);
  }
}