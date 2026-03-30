import { Module } from "@nestjs/common";
import { KiboConfig } from "../config/kibo.config"
import { InventoryService } from "./inventory.service";
import { InventoryController } from "./inventory.controller";


@Module({
    providers:[KiboConfig,InventoryService],
    controllers:[InventoryController]

})

export class InventoryModule{}