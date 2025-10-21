import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm'; 
import { Repository } from 'typeorm';
import { Administradores } from '../entities/administradores.entity'; 


@Injectable()
export class AdministradoresService {

    constructor(
        @InjectRepository(Administradores) private administradores: Repository<Administradores>
    ){}

    async obtenerAdministradores() {
        return new Promise<Administradores[]>(async (resolve, reject) => {
          try {
            const lista = await this.administradores.find();
            resolve(lista);
          } catch (error) {
            reject(error);
          }
        });
    }
}
