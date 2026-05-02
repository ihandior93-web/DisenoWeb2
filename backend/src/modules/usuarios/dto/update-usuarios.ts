import { PartialType } from '@nestjs/mapped-types';
import { CreateUsuarioDto } from './create-usuarios';

export class UpdateUsuarioDto extends PartialType(CreateUsuarioDto) {}