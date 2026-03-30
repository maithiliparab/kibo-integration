import { Module } from "@nestjs/common";
import { KiboConfig } from "src/config/kibo.config";
import { ReturnController } from "./return.controller";
import { ReturnService } from "./return.service";

@Module({
    providers:[KiboConfig,ReturnService],
    controllers:[ReturnController]
})

export class ReturnModule{}