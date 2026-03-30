import { Body, Controller, Post } from "@nestjs/common";
import { InventoryService } from "./inventory.service";
@Controller('inventory')
export class InventoryController{

    constructor(private readonly inventoryService:InventoryService){}

    @Post()
    async addInventory(@Body() modifyInventoryApiParams){
            return this.inventoryService.addInventory(modifyInventoryApiParams);
    }

    @Post('refresh')
    async refreshInventory(@Body() RefreshOperationRequest: any) {
        return this.inventoryService.smartRefresh(RefreshOperationRequest);
    }

}
