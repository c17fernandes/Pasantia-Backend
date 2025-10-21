import { ConfigService } from "@nestjs/config";
import {config} from "dotenv"
import { Usuarios } from "src/usuarios/entities/usuarios.entity";
import { DataSource } from "typeorm";

config();

const configService = new ConfigService();

export default new DataSource({
    type: 'postgres',
    host: configService.getOrThrow('localhost'),
    port: configService.getOrThrow('5432'),
    database: configService.getOrThrow('Pasantia'),
    username: configService.getOrThrow('postgres'),
    password: configService.getOrThrow('09011999'),
    migrations: ['Migrations/**'],
    entities: [Usuarios],
});