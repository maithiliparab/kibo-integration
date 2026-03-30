// import { KiboConfig } from "../config/kibo.config";
// import { Injectable } from "@nestjs/common";
// import { OrderApi } from '@kibocommerce/rest-sdk/clients/Commerce';

// @Injectable()
// export class OrderService {             
//     private orderApi: OrderApi;

//     constructor(private readonly kiboConfig: KiboConfig) {
//         const config = this.kiboConfig.getConfiguration();
//         this.orderApi = new OrderApi(config);
//     }

//     async createOrder(CreateOrderRequest: any) {
//         return this.orderApi.createOrder({order:CreateOrderRequest});
//     }

//     async getOrders() {
//         return this.orderApi.getOrders();
//     }

//     async getOrderById(orderId: string) {
//         return this.orderApi.getOrder({ orderId });
//     }

//     async orderAction(orderId:string,PerformOrderActionRequest:any){
//         return this.orderApi.performOrderAction({orderId:orderId,orderAction:PerformOrderActionRequest});
//     }
    
//     async getReturnableItem(orderId:string){
//         return this.orderApi.getOrderReturnableItems({orderId:orderId});

        
//     }
// }









import { KiboConfig } from "../config/kibo.config";
import { Injectable } from "@nestjs/common";
import { OrderApi } from '@kibocommerce/rest-sdk/clients/Commerce';
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class OrderService {             
    private orderApi: OrderApi;

    constructor(
        private readonly kiboConfig: KiboConfig,
        private readonly prisma: PrismaService,  // ← Prisma injected
    ) {
        const config = this.kiboConfig.getConfiguration();
        this.orderApi = new OrderApi(config);
    }

    //CREATE ORDER 
    async createOrder(CreateOrderRequest: any) {
       
        const kiboOrder = await this.orderApi.createOrder({ order: CreateOrderRequest });

  
        await this.prisma.order.create({
            data: {
                orderId:     kiboOrder.id?? '',
                status:      kiboOrder.status,
                totalAmount: kiboOrder.total,
                currency:    kiboOrder.currencyCode,
                customerId:  kiboOrder.userId,
            },
        });

        return kiboOrder;
    }

    //GET ALL ORDERS 
  async getOrders() {
        return this.orderApi.getOrders();
     }

    //GET ORDER BY ID 
    async getOrderById(orderId: string) {
        return this.orderApi.getOrder({ orderId });
    }

    //PERFORM ORDER ACTION 
    async orderAction(orderId: string, PerformOrderActionRequest: any) {
    
        const result = await this.orderApi.performOrderAction({
            orderId: orderId,
            orderAction: PerformOrderActionRequest,
        });

        // 2. Sync new status to Prisma DB
        await this.prisma.order.update({
            where: { orderId },
            data:  { status: result.status },
        });

        return result;
    }

    //GET RETURNABLE ITEMS
    async getReturnableItem(orderId: string) {
        return this.orderApi.getOrderReturnableItems({ orderId });
    }

    //GET ORDER FROM LOCAL DB 
    async getOrderFromDb(orderId: string) {
        return this.prisma.order.findUnique({
            where: { orderId },
        });
    }

    //GET ALL ORDERS FROM LOCAL DB (Prisma only) 
    async getAllOrdersFromDb() {
        return this.prisma.order.findMany();
    }
}