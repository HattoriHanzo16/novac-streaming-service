// import { INestApplication } from '@nestjs/common';
// import { NestFactory } from '@nestjs/core';
// import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
// import { CommonModule, LogInterceptor } from './modules/common';
// import { NestMicroserviceOptions } from '@nestjs/common/interfaces/microservices/nest-microservice-options.interface';
// import { Transport } from '@nestjs/microservices';
// import { join } from 'path';

import { NestFactory } from '@nestjs/core';
import { Transport } from '@nestjs/microservices';
import { join } from 'path';

import { ApplicationModule } from './modules/app.module';





/**
 * Default values [ENV VARS]
 * 
 */

const GRPC_HOST = process.env.GRPC_HOST || '0.0.0.0';
const GRPC_PORT = process.env.GRPC_PORT || 50051;
const PROTO_PATH = join(__dirname, 'grpc/streaming.proto');
const PACKAGE_NAME = 'streaming'


/**
 * Creating Nestjs gRPC Microservice (novac-0.1) [for streaming,lol]
 */
async function bootstrap(): Promise<void> {

    // console.log('LiveKit env', {
    //     LIVEKIT_URL: process.env.LIVEKIT_URL,
    //     LIVEKIT_API_KEY: process.env.LIVEKIT_API_KEY ? '[set]' : '[missing]',
    //     LIVEKIT_API_SECRET: process.env.LIVEKIT_API_SECRET ? '[set]' : '[missing]',
    //     GRPC_HOST: process.env.GRPC_HOST,
    //     GRPC_PORT: process.env.GRPC_PORT
    // });


    const app = await NestFactory.createMicroservice(
        ApplicationModule,
        {
            transport: Transport.GRPC,
            options: {
                package: PACKAGE_NAME,
                protoPath: PROTO_PATH,
                url: `${GRPC_HOST}:${GRPC_PORT}`,
            }

        });

    await app.listen();
}


bootstrap().catch(err => {
    // eslint-disable-next-line no-console
    console.error(err);

    const defaultExitCode = 1;
    process.exit(defaultExitCode);
});
