import { Module } from "@nestjs/common";
import { OrderService } from "./order.service";
import { OrderController } from "./order.controller";
import { KiboConfig } from "src/config/kibo.config";
import { PrismaService } from "src/prisma/prisma.service";


@Module({
    providers:[KiboConfig,OrderService,PrismaService],
    controllers:[OrderController]
})

export class OrderModule{

}