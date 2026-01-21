import { Module } from '@nestjs/common'

import { KnowledgeModule } from '@infrastructure/knowledge/knowledge.module'

@Module({
  imports: [
    KnowledgeModule
  ]
})
export class AppModule {}