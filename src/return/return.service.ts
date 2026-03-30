import { KiboConfig } from "../config/kibo.config";
import { Injectable } from "@nestjs/common";
import { ReturnApi } from "@kibocommerce/rest-sdk/clients/Commerce";

@Injectable()
export class ReturnService {
    private returnApi: ReturnApi;

    constructor(private readonly kiboConfig: KiboConfig) {
        const config = this.kiboConfig.getConfiguration();
        this.returnApi = new ReturnApi(config);
    }

    //CREATE RETURN 
    async createReturn(CreateReturnRequest: any) {
        return this.returnApi.createReturn({_return: CreateReturnRequest});
    }

    // ADD ITEM TO RETURN 
    async addItemToReturn(returnId: string, createReturnItemRequest: any) {
        return this.returnApi.createReturnItem({
            returnId: returnId,                
            returnItem: createReturnItemRequest 
        });
    }

    // GET ALL RETURNS 
    async getReturns() {
        return this.returnApi.getReturns();
    }

    // GET RETURN BY ID 
    async getReturnById(returnId: string) {
        return this.returnApi.getReturn({ returnId });
    }

    //PERFORM RETURN ACTION
  async performReturnAction(returnId:string,returnActionRequest: any) {
    return this.returnApi.performReturnActions({ returnAction:returnActionRequest,responseFields:returnId});
}

async autoRefund(returnId:string,AutoRefundOperationRequest:any){
    return this.returnApi.autoRefund( { returnId: returnId,responseFields:AutoRefundOperationRequest});
}

async createReturnShipping(returnId: string, CreateReturnShippingOrderRequest: any) {
    return this.returnApi.createReturnShippingOrder({returnId: returnId, returnItemSpecifier: CreateReturnShippingOrderRequest,  
    });
}

async restock(returnId:string,RestockReturnItemsRequest:any){
return this.returnApi.restockReturnItems({returnId:returnId,restockableReturnItem:RestockReturnItemsRequest});
}
}