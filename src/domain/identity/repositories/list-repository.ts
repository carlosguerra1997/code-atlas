export interface ListRepository<T> {
  findAll?(): T[]
  findById?(id: string): T
}