import { readFileSync } from 'fs'
import { load } from 'js-yaml'

export class MetaYamlParser {
  static parse<T>(filePath: string): T {
    const raw = readFileSync(filePath, 'utf-8')
    return load(raw) as T
  }
}