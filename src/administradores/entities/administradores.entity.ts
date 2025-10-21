import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Administradores{
    @PrimaryGeneratedColumn()
    id: number;
  
    @Column()
    primer_nombre: string;

    @Column()
    segundo_nombre: string;

    @Column()
    primer_apellido: string;

    @Column()
    segundo_apellido: string;

    @Column()
    correo: string;

    @Column()
    password: string;

    @Column()
    permiso_de_creacion: boolean;

}