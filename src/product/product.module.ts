import { Module } from '@nestjs/common';
import { ProductService } from './product.service';
import { ProductController } from './product.controller';
import { KiboConfig } from 'src/config/kibo.config';

@Module({
  providers: [ProductService,KiboConfig],
  controllers: [ProductController]
})
export class ProductModule {}
