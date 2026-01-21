import { readFileSync } from 'fs'

export class MarkdownParser {
  static parse(filePath: string): string {
    return readFileSync(filePath, 'utf-8')
  }
}