import { ListRepository } from '@domain/identity/repositories/list-repository'

export interface AlgorithmRepository<T> extends ListRepository<T> {
  
}

export const AlgorithmRepository = Symbol('UserRepository')