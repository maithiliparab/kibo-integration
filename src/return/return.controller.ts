import { Body, Controller, Get, Post, Param } from "@nestjs/common";  
import { ReturnService } from "./return.service";

@Controller('return')  
export class ReturnController {

    constructor(private readonly returnService: ReturnService) {}

    // POST /return
    @Post()
    async createReturn(@Body() CreateReturnRequest: any) {  
        return this.returnService.createReturn(CreateReturnRequest); 
    }

    // POST /return/:returnId/item
    @Post(':returnId/item')   
    async addItemToReturn(
        @Param('returnId') returnId: string,           
        @Body() createReturnItemRequest: any,        
    ) {
        return this.returnService.addItemToReturn(returnId, createReturnItemRequest);
    }

    // GET /return
    @Get()
    async getReturns() {
        return this.returnService.getReturns();
    }

    // GET /return/:returnId
    @Get(':returnId')
    async getReturnById(@Param('returnId') returnId: string) {
        return this.returnService.getReturnById(returnId);
    }

    // POST /return/action
    @Post(':returnId/action')
    async performReturnAction(@Param('returnId') returnId: string,@Body() returnActionRequest: any) {
        return this.returnService.performReturnAction(returnId,returnActionRequest);
    }

    @Post(':returnId/autorefund')
    async autoRefund(@Param('returnId') returnId: string ,@Body() AutoRefundOperationRequest:any){
        return this.returnService.autoRefund(returnId,AutoRefundOperationRequest);
    }

    @Post(':returnId/createShipping')
    async createReturnShippingOrder(@Param('returnId') returnId: string ,@Body() CreateReturnShippingOrderRequest:any){
        return this.returnService.createReturnShipping(returnId,CreateReturnShippingOrderRequest);
    }
    
    @Post((':returnId/restock'))
    async restock(@Param('returnId') returnId: string ,@Body() RestockReturnItemsRequest:any){
        return this.returnService.restock(returnId,RestockReturnItemsRequest);

    }
}