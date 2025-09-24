import { INestApplication, Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService2 extends PrismaClient implements OnModuleInit {
  constructor() {
    const secondUrl = process.env.DATABASE_URL2;
    super({datasources: {db: { url: secondUrl }}});
  }
  async onModuleInit() {
    await this.$connect();
  }

  async enableShutdownHooks(app: INestApplication) {
    (this as any).$on('beforeExit', async () => {
      await app.close();
    });
  }
}