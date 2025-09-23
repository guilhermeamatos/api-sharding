import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dtos/create-user.dto';
import { ShardingRouterService } from 'src/sharding-router/sharding-router.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService, private shardingRouter: ShardingRouterService) {}

  create(data: CreateUserDto) {
    this.shardingRouter.doSharding(data.country);
    return this.prisma.user.create({ data });
  }

  findById(id: number, country: string) {
    this.shardingRouter.doSharding(country);
    return this.prisma.user.findUnique({ where: { id } });
  }
}