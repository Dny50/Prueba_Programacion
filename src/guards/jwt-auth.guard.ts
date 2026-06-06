import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    
    
    if (request.method === 'GET') {
      return true;
    }

   
    const authHeader = request.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('Se requiere un token JWT para realizar operaciones de escritura.');
    }

    const token = authHeader.split(' ')[1];

    try {
      
      const payload = await this.jwtService.verifyAsync(token, {
        secret: 'MiClaveSecretaSuperSegura123',
      });

      
      if (payload.role !== 'staff') {
        throw new UnauthorizedException('Acceso denegado. Solo los usuarios de tipo staff pueden escribir.');
      }

      
      request['user'] = payload;
      return true;
    } catch {
      throw new UnauthorizedException('Token inválido o expirado.');
    }
  }
}