import { Module } from "@nestjs/common";
import { ShipmentService } from "./shipment.service";
import { ShipmetController } from "./shipment.controller";
import { KiboConfig } from "src/config/kibo.config";

@Module({
    providers:[ShipmentService,KiboConfig],
    controllers:[ShipmetController]

})

export class ShipmentModule{}