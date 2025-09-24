import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dtos/create-posts.dto';

@Controller()
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Post('posts')
  create(@Body() dto: CreatePostDto) {
    return this.postsService.create(dto);
  }

  @Get('feed/:userId')
  feed(@Param('userId') userId: string, @Param('country') country: string) {
    const id = Number(userId);
    return this.postsService.feedByUser(id, country);
  }
}
