import { Module } from '@nestjs/common';
import { UsuariosModule } from './usuarios/usuarios.module';
import { TypeOrmModule } from '@nestjs/typeorm'; 
import { AdministradoresModule } from './administradores/administradores.module';

@Module({
  imports: [TypeOrmModule.forRoot({
    type: 'postgres',
    host: 'localhost',
    port: 5432,
    username: 'postgres',
    password: '09011999',
    database: 'Pasantia',
    entities: ['dist/**/*.entity{.ts,.js}'],
    synchronize: false,
  }), 
  UsuariosModule, AdministradoresModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
