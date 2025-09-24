import { INestApplication, Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService3 extends PrismaClient implements OnModuleInit {
  constructor() {
    const thirdUrl = process.env.DATABASE_URL3;
    super({datasources: {db: { url: thirdUrl }}});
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