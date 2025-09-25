import { uniqueCharCount } from './uniqueCharCount'

export function sortByUniqueChars(strings: string[]): string[] {
  return [...strings].sort((a, b) => uniqueCharCount(a) - uniqueCharCount(b))
}
