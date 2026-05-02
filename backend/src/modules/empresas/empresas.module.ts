// Ejemplo para empresas.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmpresasService } from './empresas.service';
import { EmpresasController } from './empresas.controller';
import { Empresa } from './entities/empresa.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Empresa])], // <--- ESTO ES VITAL
  controllers: [EmpresasController],
  providers: [EmpresasService],
})
export class EmpresasModule {}