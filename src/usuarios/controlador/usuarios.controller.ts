import { Controller, Get, Post, Body } from '@nestjs/common';
import { CrearUsuarioDTO } from '../dto/usuarios.dto';
import { UsuariosService } from './../servicios/usuarios.service'; 


@Controller('suscripcion')
export class UsuariosController {

    constructor(
        private usuariosService: UsuariosService
    ) {}

    @Get('ObtenerSuscripciones')
    obtenerListaSuscripciones() {
        var lista = this.usuariosService.obtenerListaSuscripciones();
        return lista;
    }

    @Post('RegistrarSuscripcion')
    registrarSuscripcion(@Body() body: CrearUsuarioDTO){
        return this.usuariosService.registrarSuscripcion(body); //cambiar por respuesta de ok
    }
}
