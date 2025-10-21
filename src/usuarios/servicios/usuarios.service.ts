import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm'; 
import { Repository } from 'typeorm';
import { Usuarios } from '../entities/usuarios.entity'; 
import { CrearUsuarioDTO } from '../dto/usuarios.dto'; 

@Injectable()
export class UsuariosService {
  
    constructor(
        @InjectRepository(Usuarios) private usuarios: Repository<Usuarios>
    ){}

    async obtenerListaSuscripciones() {
        return new Promise<Usuarios[]>(async (resolve, reject) => {
          try {
            const lista = await this.usuarios.find();
            resolve(lista);
          } catch (error) {
            reject(error);
          }
        });
      }

    registrarSuscripcion(body:CrearUsuarioDTO ) {
        const nuevoUsuario = this.usuarios.create(body)
        return this.usuarios.save(nuevoUsuario);
    }
}
