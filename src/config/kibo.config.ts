import { Injectable } from '@nestjs/common';
import { Configuration } from '@kibocommerce/rest-sdk';

@Injectable()
export class KiboConfig {

  getConfiguration(): Configuration {
    const config = new Configuration({
      tenantId: process.env.KIBO_TENANT_ID,
      siteId: process.env.KIBO_SITE_ID,
      clientId: process.env.KIBO_CLIENT_ID,
      sharedSecret: process.env.KIBO_SHARED_SECRET,
      apiHost: process.env.KIBO_API_HOST,        
      authHost: process.env.KIBO_AUTH_HOST,
      apiEnv: process.env.KIBO_API_ENV,
    });

    return config;
  }

}