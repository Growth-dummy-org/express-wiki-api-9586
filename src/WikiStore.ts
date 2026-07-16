// Node/Express + TypeScript wiki API (build variant 3)

export interface Wiki {
  id: number
  name: string
  rating?: string
}

const items: Wiki[] = []
let seq = 0

export function all(): Wiki[] {
  return items
}

export function add(name: string): Wiki {
  const item: Wiki = { id: ++seq, name }
  items.push(item)
  return item
}
