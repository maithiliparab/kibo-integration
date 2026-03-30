import { Controller, Get, Post, Patch, Param, Query, Body, Put, Delete } from '@nestjs/common';
import { ProductService } from './product.service';

@Controller('product')
export class ProductController {
    constructor(private readonly productService: ProductService) { }

     // GET all products from PostgreSQL
    @Get()
    async getAllProducts() {
        return this.productService.getProducts();
    }

    // GET single product by kiboProductCode from PostgreSQL
    @Get(':productCode')
    async getProductByCode(@Param('productCode') productCode: string) {
        return this.productService.getProductByCode(productCode);
    }

    // SYNC all products from Kibo → PostgreSQL
    @Post('sync')
    async syncProducts() {
        return this.productService.syncProducts();
    }

    // CREATE product in Kibo + PostgreSQL
    @Post()
    async createProduct(@Body() catalogAdminsProduct) {
        return this.productService.createProduct(catalogAdminsProduct);
    }

    // UPDATE product in Kibo + PostgreSQL
    @Put(':productCode')
    async updateProduct(@Param('productCode') productCode: string, @Body() catalogAdminsProduct) {
        return this.productService.updateProduct(productCode, catalogAdminsProduct);
    }

    // DELETE product in Kibo + PostgreSQL
    @Delete(':productCode')
    async deleteProduct(@Param('productCode') productCode: string) {
        return this.productService.deleteProduct(productCode);
    }

 @Put(':productCode/variations')           
async enableVariation(
    @Param('productCode') productCode: string,
    @Body() productVariations: any,        
) {
    return this.productService.updateProductVariation(
        productCode,
        productVariations
    );
}

@Get(':productCode/variations')
async getProductVariations(@Param('productCode') productCode: string) {
    return this.productService.getProductVariations(productCode);
}
}