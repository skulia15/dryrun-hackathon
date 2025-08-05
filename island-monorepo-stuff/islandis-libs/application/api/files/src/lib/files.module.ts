import { Module } from '@nestjs/common'
import { BullModule as NestBullModule } from '@nestjs/bull'
import { createRedisCluster } from '@/islandis/cache'
import { SigningModule } from '@/islandis/dokobit-signing'
import { LoggingModule } from '@/islandis/logging'
import { AwsModule } from '@/islandis/nest/aws'
import { FileService } from './file.service'

import { ApplicationFilesConfig } from './files.config'
import { ConfigType } from '@nestjs/config'
import { UploadProcessor } from './upload.processor'
import { FileStorageModule } from '@/islandis/file-storage'
import { ApplicationApiCoreModule } from '@/islandis/application/api/core'

@Module({
  imports: [
    ApplicationApiCoreModule,
    AwsModule,
    SigningModule,
    LoggingModule,
    FileStorageModule,
  ],
  providers: [FileService, UploadProcessor],
  exports: [FileService],
})
export class ApplicationFilesModule {}

export const createBullModule = () => {
  if (process.env.INIT_SCHEMA === 'true') {
    return NestBullModule.registerQueueAsync()
  } else {
    return NestBullModule.registerQueueAsync({
      name: 'upload',
      useFactory: (config: ConfigType<typeof ApplicationFilesConfig>) => ({
        prefix: `{${config.bullModuleName}}`,
        createClient: () =>
          createRedisCluster({
            name: config.bullModuleName,
            ssl: config.redis.ssl,
            nodes: config.redis.nodes,
            noPrefix: true,
          }),
      }),
      inject: [ApplicationFilesConfig.KEY],
    })
  }
}
