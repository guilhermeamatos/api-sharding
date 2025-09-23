import { Injectable } from '@nestjs/common';

@Injectable()
export class ShardingRouterService {
    private readonly defaultUrl = process.env.DATABASE_URL;
    private shardsUrls =  {}; 
    
    constructor() {
        const shardKeys = process.env.SHARD_KEYS?.split(" ") ?? [];
        const urls = process.env.SHARD_URLS?.split(" ") ?? [];
        for(let i = 0; i < shardKeys?.length; i++) {
            this.shardsUrls[shardKeys[i]] = urls[i];
        }
    }

    doSharding(country: string) {
        process.env.DATABASE_URL=this.shardsUrls[country] ?? this.defaultUrl;
    }
}