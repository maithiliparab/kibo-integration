

import { Body, Controller, Get, Post, Param, Put } from "@nestjs/common";
import { OrderService } from "../order/order.service";

@Controller('order')
export class OrderController {
    constructor(private readonly orderService: OrderService) {}

    // POST /order 
    @Post()
    async createOrders(@Body() CreateOrderRequest: any) {
        return this.orderService.createOrder(CreateOrderRequest);
    }

    // GET /order  → get all orders from Kibo
    @Get()
    async getOrders() {
        return this.orderService.getOrders();
    }

    // GET /order/db  → get all orders from Prisma DB
    @Get('db')
    async getAllOrdersFromDb() {
        return this.orderService.getAllOrdersFromDb();
    }

    // GET /order/:orderId  → get single order from Kibo
    @Get(':orderId')
    async getById(@Param('orderId') orderId: string) {
        return this.orderService.getOrderById(orderId);
    }

    // GET /order/db/:orderId  → get single order from Prisma DB
    @Get('db/:orderId')
    async getOrderFromDb(@Param('orderId') orderId: string) {
        return this.orderService.getOrderFromDb(orderId);
    }

    // PUT /order/:orderId  → perform action 
    @Put(':orderId')
    async performOrderAction(
        @Param('orderId') orderId: string,
        @Body() PerformOrderActionRequest: any,
    ) {
        return this.orderService.orderAction(orderId, PerformOrderActionRequest);
    }

    // GET /order/return/:orderId  → get returnable items
    @Get('return/:orderId')
    async getReturnableItems(@Param('orderId') orderId: string) {
        return this.orderService.getReturnableItem(orderId);
    }
}