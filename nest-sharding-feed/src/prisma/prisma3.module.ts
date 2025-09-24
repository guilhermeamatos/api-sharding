import { Global, Module } from '@nestjs/common';
import { PrismaService3 } from './prisma3.service';

@Global()
@Module({
    providers: [PrismaService3],
    exports: [PrismaService3]
})
export class Prisma3Module {}
