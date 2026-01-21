export abstract class AlgorithmLoader {
  protected yamlName: string = 'meta.yaml'

  abstract loadByFolderPath(folderPath: string): any
}