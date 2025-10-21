import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm'; 
import { Repository } from 'typeorm';
import { Correo } from '../entities/correo.entity'; 
import { CorreoDTO } from '../dto/correo.dto';
import { transporter } from 'mailer';
import { UsuariosService } from '../../usuarios/servicios/usuarios.service'
import { Usuarios } from '../../usuarios/entities/usuarios.entity'; 


@Injectable()
export class CorreoService {

    constructor(
        @InjectRepository(Correo) private correo: Repository<Correo>, private usuariosService: UsuariosService
    ){}

    registrarCorreo(body:CorreoDTO ) {
        const nuevoCorreo = this.correo.create(body)
        return this.correo.save(nuevoCorreo);
    }

    async obtenerListaCorreos(){
        return new Promise<Correo[]>(async (resolve, reject) => {
            try {
              const lista = await this.correo.find();
              resolve(lista);
            } catch (error) {
              reject(error);
            }
          });
    }
    

    async enviarCorreo(body:CorreoDTO){
        
        var correos: string[] = [];
        var suscripciones: Promise<Usuarios[]>;
        
        this.usuariosService.obtenerListaSuscripciones().then(suscripciones => {
            for (const suscripcion of suscripciones) {
              correos.push(suscripcion.correo);
            }
        });
        
        
        await transporter.sendMail({
            from: '"ADIN S.C." <eventosadin@gmail.com>', // sender address
            to: correos,
            subject: body.asunto, 
            text: body.contenido, 
        });
    }
    
}
