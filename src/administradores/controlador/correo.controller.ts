import { Body, Controller, Get, Post } from '@nestjs/common';
import { CorreoService } from '../servicios/correo.service';
import { CorreoDTO } from '../dto/correo.dto';

@Controller('correo')
export class CorreoController {


    constructor(
        private CorreoService: CorreoService
    ) {}

    @Post('RegistrarCorreo')
    RegistrarCorreo(@Body() body: CorreoDTO){
        return this.CorreoService.registrarCorreo(body); 
    }

    @Post('EnviarCorreo')
    enviarCorreo(@Body() body: CorreoDTO){
        return this.CorreoService.enviarCorreo(body); 
    }

    @Get('ObtenerCorreo')
    obtenerCorreo(){
        var lista = this.CorreoService.obtenerListaCorreos();
        return lista;
    }
}
