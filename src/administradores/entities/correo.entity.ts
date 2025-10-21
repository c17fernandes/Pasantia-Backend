import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Correo{
    @PrimaryGeneratedColumn()
    id: number;
  
    @Column()
    contenido: string;

    @Column()
    asunto: string;

    @Column()
    id_administrador: number;

}