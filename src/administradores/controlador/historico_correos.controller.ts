import { Body, Controller, Post } from '@nestjs/common';
import { HistoricoCorreosService } from '../servicios/historico_correos.service';
import { HistoricoCorreoDTO } from '../dto/historicoCorreo.dto';

@Controller('historico-correos')
export class HistoricoCorreosController {
    constructor(
        private HistoricoService: HistoricoCorreosService
    ) {}

    @Post('RegistrarHistorico')
    registrarSuscripcion(@Body() body: HistoricoCorreoDTO){
        return this.HistoricoService.registrarHistorico(body); 
    }
}
