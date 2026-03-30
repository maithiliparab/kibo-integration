import { Module } from '@nestjs/common';
import { KiboConfig } from './kibo.config';

@Module({
     providers: [KiboConfig],
     exports: [KiboConfig], 
})
export class ConfigModule {}
