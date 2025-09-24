import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PrismaService2 } from '../prisma/prisma2.service';
import { PrismaService3 } from '../prisma/prisma3.service';
import { CreateUserDto } from './dtos/create-user.dto';

@Injectable()
export class UsersService {

  constructor(private prisma1: PrismaService, private prisma2: PrismaService2, 
    private prisma3: PrismaService3) {}

  create(data: CreateUserDto) {
    if(data.country === 'br') {
      return this.prisma1.user.create({ data });
    } else if(data.country === 'jp') {
      return this.prisma2.user.create({ data });
    } else {
      return this.prisma3.user.create({ data });
    }
  }

  findById(id: number, country: string) {
    if(country === 'br') {
      return this.prisma1.user.findUnique({ where: { id } });
    } else if(country === 'jp') {
      return this.prisma2.user.findUnique({ where: { id } });
    } else {
      return this.prisma3.user.findUnique({ where: { id } });
    }
  }
}