import { Module } from '@nestjs/common'

import { AlgorithmRepository } from '@domain/algorithm/algorithm-repository'
import { FileSystemAlgorithmRepository } from '@infrastructure/knowledge/filesystem/file-system-algorithm-repository'

@Module({
  providers: [
    {
      provide: AlgorithmRepository,
      useClass: FileSystemAlgorithmRepository
    }
  ],
  exports: [
    AlgorithmRepository
  ]
})
export class KnowledgeModule {}