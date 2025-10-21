import { Injectable } from '@nestjs/common';
import { Historico_correos } from '../entities/historico_correos.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { HistoricoCorreoDTO } from '../dto/historicoCorreo.dto';

@Injectable()
export class HistoricoCorreosService {

    constructor(
        @InjectRepository(Historico_correos) private historico: Repository<Historico_correos>
    ){}

    registrarHistorico(body:HistoricoCorreoDTO ) {
        const nuevohistorico = this.historico.create(body);
        nuevohistorico.fecha_envio= new Date();
        return this.historico.save(nuevohistorico);
    }
}
