import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { Prisma2Module } from 'src/prisma/prisma2.module';
import { Prisma3Module } from 'src/prisma/prisma3.module';

@Module({
  controllers: [UsersController],
  providers: [UsersService],
  imports: [Prisma2Module, Prisma3Module]
})
export class UsersModule {}
