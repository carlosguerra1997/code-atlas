export class Algorithm {
  constructor (
    readonly id: string,
    readonly category: string,
    readonly difficulty: string,
    readonly summary: Record<string, string>,
    readonly explanations: Record<string, string>,
    readonly timeComplexity: Record<string, string>,
    readonly preconditions: string[]
  ) {}
}