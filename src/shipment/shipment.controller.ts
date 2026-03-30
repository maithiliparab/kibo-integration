import { Body, Controller, Param, Post, Put } from "@nestjs/common";
import { ShipmentService } from "./shipment.service";

@Controller('shipment')
export class ShipmetController {

  constructor(private readonly shipmentService: ShipmentService) { }
  @Put(':shipmentNumber/:taskName')
  async execute(
    @Param('shipmentNumber') shipmentNumber: number,
    @Param('taskName') taskName: string,
    @Body() ExecuteRequest: any
  ) {
    return this.shipmentService.executeUsingPut(
      shipmentNumber,
      taskName,
      ExecuteRequest
    );
  }
}