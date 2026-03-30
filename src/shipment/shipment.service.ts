import { KiboConfig } from "../config/kibo.config";
import { Injectable } from "@nestjs/common";
import {ShipmentApi} from "@kibocommerce/rest-sdk/clients/Fulfillment/apis"

@Injectable()
export class ShipmentService{
    private shipmentAPi:ShipmentApi;
    constructor(private readonly kiboConfig:KiboConfig){
         const config=this.kiboConfig.getConfiguration();
         this.shipmentAPi=new ShipmentApi(config);
    }

    async executeUsingPut(shipmentNumber:number,taskName:string,ExecuteRequest:any){
        this.shipmentAPi.execute({shipmentNumber:shipmentNumber,taskName:taskName,taskCompleteDto:ExecuteRequest})
    }
}