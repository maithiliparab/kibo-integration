import { Injectable } from '@nestjs/common';
import { KiboConfig } from '../config/kibo.config';
import { ProductsApi, CatalogAdminsProduct,ProductVariationsApi } from '@kibocommerce/rest-sdk/clients/CatalogAdministration';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ProductService {
    private productsApi: ProductsApi;
    private productVariationsApi:ProductVariationsApi
    constructor(private readonly kiboConfig: KiboConfig, private readonly prisma: PrismaService) {
        const config = this.kiboConfig.getConfiguration();
        this.productsApi = new ProductsApi(config);
        this.productVariationsApi=new ProductVariationsApi(config)
    }

    // GET all products from PostgreSQL
    async getProducts() {
        return this.prisma.product.findMany();
    }

    // GET single product from PostgreSQL
    async getProductByCode(kiboProductCode: string) {
        return this.prisma.product.findUnique({
            where: { kiboProductCode }
        });
    }

    // CREATE product in Kibo + Save to PostgreSQL
    async createProduct(catalogAdminsProduct: CatalogAdminsProduct) {
        // 1. Create in Kibo first
        const kiboProduct = await this.productsApi.addProduct({ catalogAdminsProduct });

        // 2. Save to PostgreSQL
        return this.prisma.product.create({
            data: {
                kiboProductCode: kiboProduct.productCode || '',
                name: kiboProduct.content?.productName || '',
                price: kiboProduct.price?.price || 0,
                salePrice: kiboProduct.price?.salePrice,
                imageUrl: kiboProduct.content?.productImages?.[0]?.imageUrl,
                isActive: kiboProduct.productInCatalogs?.[0]?.isActive ?? true,
                stock:           0,   
            }
        });
    }

    // UPDATE product in Kibo + Update in PostgreSQL
    async updateProduct(productCode: string, catalogAdminsProduct: CatalogAdminsProduct) {
        // 1. Update in Kibo first
        const kiboProduct = await this.productsApi.updateProduct({ productCode, catalogAdminsProduct });

        // 2. Update in PostgreSQL
        return this.prisma.product.update({
            where: { kiboProductCode: productCode },
            data: {
                name: kiboProduct.content?.productName || '',
                price: kiboProduct.price?.price || 0,
                salePrice: kiboProduct.price?.salePrice,
                imageUrl: kiboProduct.content?.productImages?.[0]?.imageUrl,
            }
        });
    }

    // DELETE product in Kibo + Delete in PostgreSQL
    async deleteProduct(productCode: string) {
        // 1. Delete in Kibo first
        await this.productsApi.deleteProduct({ productCode });

        // 2. Delete in PostgreSQL
        return this.prisma.product.delete({
            where: { kiboProductCode: productCode }
        });
    }

    // SYNC all products from Kibo → PostgreSQL
    async syncProducts() {

        // 1. Fetch all from Kibo
        const response = await this.productsApi.getProducts({ pageSize: 200 });
        const kiboProducts = response.items || [];

        // 2. Save each to PostgreSQL
        for (const product of kiboProducts) {
            await this.prisma.product.upsert({
                where: { kiboProductCode: product.productCode || '' },
                update: {
                    name: product.content?.productName || '',
                    price: product.price?.price || 0,
                    salePrice: product.price?.salePrice,
                    imageUrl: product.content?.productImages?.[0]?.imageUrl,
                },
                create: {
                    kiboProductCode: product.productCode || '',
                    name: product.content?.productName || '',
                    price: product.price?.price || 0,
                    salePrice: product.price?.salePrice,
                    imageUrl: product.content?.productImages?.[0]?.imageUrl,
                    isActive: product.productInCatalogs?.[0]?.isActive ?? true,
                    stock:           0,   
                }
            });
        }

        return { message: `${kiboProducts.length} products synced successfully!` };
    }


async updateProductVariation(
    productCode: string,
    productVariations: any
) {
    return this.productVariationsApi.updateProductVariations({
        productCode:              productCode,
        productVariationCollection: productVariations  // ← collection wrapper
    });
}

async getProductVariations(productCode: string) {
    return this.productVariationsApi.getProductVariations({
        productCode: productCode
    });
}
}