import { Controller, Get } from '@nestjs/common';
import { AdministradoresService } from '../servicios/administradores.service';

@Controller('administradores')
export class AdministradoresController {
    constructor(
        private administradoresService: AdministradoresService
    ) {}

    @Get('ObtenerAdministradores')
    obtenerAdministradores(){
        var lista = this.administradoresService.obtenerAdministradores();
        return lista;
    }
}
