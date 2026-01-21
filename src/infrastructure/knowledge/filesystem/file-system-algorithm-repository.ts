import { Algorithm } from '@domain/algorithm/algorithm'
import { AlgorithmRepository } from '@domain/algorithm/algorithm-repository'

export class FileSystemAlgorithmRepository implements AlgorithmRepository<Algorithm> {
  private readonly algorithms: Algorithm[] = []

  findById(id: string): Algorithm {
    const algorithmFound = this.algorithms.find((algorithm) => algorithm.id === id)
    return algorithmFound
  }

  findAll(): Algorithm[] {
    return this.algorithms
  }
}