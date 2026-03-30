import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from './config/config.module';
import { ProductModule } from './product/product.module';
import { PrismaModule } from './prisma/prisma.module';
import { InventoryModule } from './inventory/inventory.module';
import { OrderModule } from './order/order.module';
import { ShipmentModule } from './shipment/shipment.module';
import { ReturnModule } from './return/return.module';

@Module({
  imports: [
    PrismaModule,      
    ConfigModule,      
    ProductModule,  
    InventoryModule,
    OrderModule,
    ShipmentModule,
    ReturnModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}