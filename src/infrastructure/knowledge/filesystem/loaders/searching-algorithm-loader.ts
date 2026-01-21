import * as path from 'path'

import { AlgorithmLoader } from '@infrastructure/knowledge/filesystem/loaders/algorithm-loader'
import { MetaYamlParser } from '@infrastructure/knowledge/filesystem/parsers/meta-yaml-parser'

export class SearchingAlgorithmLoader extends AlgorithmLoader {
  public loadByFolderPath(folderPath: string): any {
    const metaFolderPath = path.join(folderPath, this.yamlName)
    const meta = MetaYamlParser.parse(metaFolderPath)
  }
}