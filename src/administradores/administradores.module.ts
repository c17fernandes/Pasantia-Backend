import { Module } from '@nestjs/common';
import { AdministradoresService } from './servicios/administradores.service';
import { AdministradoresController } from './controlador/administradores.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Administradores } from './entities/administradores.entity';
import { HistoricoCorreosService } from './servicios/historico_correos.service';
import { CorreoService } from './servicios/correo.service';
import { CorreoController } from './controlador/correo.controller';
import { HistoricoCorreosController } from './controlador/historico_correos.controller';
import { Historico_correos } from './entities/historico_correos.entity';
import { Correo } from './entities/correo.entity';
import { UsuariosService } from 'src/usuarios/servicios/usuarios.service';
import { Usuarios } from 'src/usuarios/entities/usuarios.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Administradores,Historico_correos,Correo,Usuarios])
  ],
  providers: [AdministradoresService, HistoricoCorreosService, CorreoService,UsuariosService],
  controllers: [AdministradoresController, CorreoController, HistoricoCorreosController]
})
export class AdministradoresModule {}
 