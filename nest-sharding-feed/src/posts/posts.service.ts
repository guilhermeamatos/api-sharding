import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PrismaService2 } from '../prisma/prisma2.service';
import { PrismaService3 } from '../prisma/prisma3.service';
import { CreatePostDto } from './dtos/create-posts.dto';
import { User } from '@prisma/client';

@Injectable()
export class PostsService {
  constructor(private prisma1: PrismaService, private prisma2: PrismaService2, 
    private prisma3: PrismaService3) {}
    
  getUserShard(id: number) {
    let promises: Array<any> = [];
    promises.push(new Promise((resolve, reject) => {
      this.prisma1.user.findUnique({ where: { id } });
    }));
    promises.push(new Promise((resolve, reject) => {
      this.prisma2.user.findUnique({ where: { id } });
    }));
    promises.push(new Promise((resolve, reject) => {
      this.prisma3.user.findUnique({ where: { id } });
    }));
    return promises;
  }

  async create(dto: CreatePostDto) {
    const results = await Promise.all(this.getUserShard(dto.userId));
    let dataPost = { 
      title: dto.title, 
      content: dto.content, 
      userId: results[0] ?? results[1] ?? results[2],
      country: dto.country
    };
    
    if(results[0]) {
      return this.prisma1.post.create({
        data: dataPost
      });
    } else if(results[1]) {
      return this.prisma2.post.create({
        data: dataPost
      });
    } else {
      return this.prisma3.post.create({
        data: dataPost
      });
    }
  }

  async feedByUser(userId: number, country: string) {
    if(country === 'br') {
      return this.prisma1.post.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
      });
    } else if(country === 'jp') {
      return this.prisma2.post.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
      });
    } else {
      return this.prisma3.post.findMany({
        where: { userId },
        orderBy: { createdAt: 'desc' },
      });
    }
  }
}
