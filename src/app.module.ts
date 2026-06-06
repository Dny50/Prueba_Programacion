import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MongooseModule } from '@nestjs/mongoose';
import { JwtModule } from '@nestjs/jwt'; 
import { VeterinariaModule } from './modulos/veterinaria/veterinaria.module';
import { HistorialModule } from './modulos/historial/historial.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    
   
    JwtModule.register({
      global: true,
      secret: 'MiClaveSecretaSuperSegura123',
      signOptions: { expiresIn: '1d' },
    }),

    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: ':memory:',
      dropSchema: false,
      autoLoadEntities: true,
      synchronize: true,
    }),

    MongooseModule.forRoot('mongodb://localhost:27017/petcare_mongo'),

    VeterinariaModule,
    HistorialModule,
  ],
})
export class AppModule {}