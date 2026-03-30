import { Injectable } from "@nestjs/common";
import { KiboConfig } from "../config/kibo.config";
import { ModifyInventoryApi } from '@kibocommerce/rest-sdk/clients/Inventory';

@Injectable()
export class InventoryService {
    private inventoryApi: ModifyInventoryApi;

    constructor(private readonly kiboConfig: KiboConfig) {
        const config = this.kiboConfig.getConfiguration();
        this.inventoryApi = new ModifyInventoryApi(config);
    }

    async addInventory(body: any) {
        return this.inventoryApi.adjust({
            xVolTenant: Number(process.env.KIBO_TENANT_ID),
            adjustRequest: body
        });
    }

     async smartRefresh(RefreshOperationRequest: any){
        return this.inventoryApi.refresh({
             xVolTenant: Number(process.env.KIBO_TENANT_ID),
            refreshRequest:  RefreshOperationRequest

        });
     }
}