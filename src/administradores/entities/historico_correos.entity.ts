import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity()
export class Historico_correos{
    @PrimaryColumn()
    id_usuarios: number;
  
    @PrimaryColumn()
    id_correo: number;

    @Column()
    fecha_envio: Date;

}