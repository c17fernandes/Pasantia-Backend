import { Module } from '@nestjs/common';
import { UsuariosService } from './servicios/usuarios.service';
import { UsuariosController } from './controlador/usuarios.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Usuarios } from './entities/usuarios.entity';


@Module({
  imports: [
    TypeOrmModule.forFeature([Usuarios])
  ],
  providers: [UsuariosService],
  controllers: [UsuariosController]
})
export class UsuariosModule {}
