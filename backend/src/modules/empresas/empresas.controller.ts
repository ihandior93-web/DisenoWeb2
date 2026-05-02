import { Controller, Get, Post, Body, Put, Param, Delete } from '@nestjs/common';
import { EmpresasService } from './empresas.service';

@Controller('empresas')
export class EmpresasController {
  constructor(private readonly servicio: EmpresasService) {}

  @Post()
  crear(@Body() datos: any) {
    return this.servicio.crear(datos);
  }

  @Get()
  obtenerTodos() {
    return this.servicio.obtenerTodos();
  }

  @Get(':id')
  obtenerUno(@Param('id') id: string) {
    return this.servicio.obtenerUno(+id);
  }

  @Put(':id')
  actualizar(@Param('id') id: string, @Body() datos: any) {
    return this.servicio.actualizar(+id, datos);
  }

  @Delete(':id')
  eliminar(@Param('id') id: string) {
    return this.servicio.eliminar(+id);
  }
}