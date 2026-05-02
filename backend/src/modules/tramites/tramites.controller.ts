import { Controller, Get, Post, Body, Put, Param, Delete, UseGuards, Request, UnauthorizedException } from '@nestjs/common';
import { TramitesService } from './tramites.service';
import { CreateTramiteDto } from './dto/create-tramite.dto';
import { UpdateTramiteDto } from './dto/update-tramite.dto';

@Controller('tramites')
export class TramitesController {
  constructor(private readonly servicio: TramitesService) {}

  @Post()
  crear(@Body() datos: CreateTramiteDto) {
    return this.servicio.crear(datos);
  }

  @Get()
  listarTodo() {
    return this.servicio.listarTodo();
  }

  @Get(':id')
  buscarPorId(@Param('id') id: string) {
    return this.servicio.buscarPorId(+id);
  }

  @Put(':id')
  modificar(@Param('id') id: string, @Body() datos: UpdateTramiteDto) {
    return this.servicio.modificar(+id, datos);
  }

  @Delete(':id')
  quitar(@Param('id') id: string, @Request() req: any) {
    const rolUsuario = req.headers['role']; // Puedes probar pasando el rol por header desde Thunder Client

    if (rolUsuario !== 'ADMIN') {
      throw new UnauthorizedException('Acceso denegado: Solo el Administrador puede eliminar registros.');
    }
    return this.servicio.quitar(+id);
  }
}