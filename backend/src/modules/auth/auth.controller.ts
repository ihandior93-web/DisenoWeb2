import { Controller, Post, Body, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(@Body() body: any) {
    const { email, password } = body;
    
    if (email === 'admin@gmail.com' && password === 'admin123') {
      return {
        message: 'Acceso de administrador concedido',
        access_token: 'fake-jwt-token-admin',
        role: 'ADMIN'
      };
    }

    try {
      const user = await this.authService.validarUsuario(email, password);
      return {
        message: 'Acceso de usuario concedido',
        access_token: 'fake-jwt-token-user',
        user
      };
    } catch (e) {
      throw new UnauthorizedException('Credenciales inválidas');
    }
  }
}