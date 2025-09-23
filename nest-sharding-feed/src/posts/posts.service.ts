import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePostDto } from './dtos/create-posts.dto';
import { ShardingRouterService } from 'src/sharding-router/sharding-router.service';

@Injectable()
export class PostsService {
  constructor(private prisma: PrismaService, private shardingRouter: ShardingRouterService) {}

  // TODO: route when add a post too
  async create(dto: CreatePostDto) {
    const user = await this.prisma.user.findUnique({ where: { id: dto.userId } });
    if (!user) throw new NotFoundException('User not found');

    this.shardingRouter.doSharding(user.country);
    return this.prisma.post.create({
      data: { title: dto.title, content: dto.content, userId: user.id },
    });
  }

  async feedByUser(userId: number) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    this.shardingRouter.doSharding(user.country);
    // chamada pra databse url e retornar posts
    return this.prisma.post.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }
}
