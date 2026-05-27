import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
     imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'local123',
      database: 'nest_practice',

      autoLoadEntities: true, // IMPORTANT
      synchronize: true, // dev only (auto table create)
    }),
  ],
})

export class DatabaseModule {}
