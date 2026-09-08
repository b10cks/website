import type { B10cksItem } from '~/b10cks/types'

interface ProcessedB10cksItem extends B10cksItem {
  [key: string]: unknown
  style: object
}

function applySpacerStyle(block: ProcessedB10cksItem, space: number | null): void {
  if (space !== null) {
    block.style = {
      ...block.style,
      zIndex: space < 0 ? -1 : undefined,
      marginTop: `${space}rem`,
    }
  }
}

function processBlocks(rawBlocks: ProcessedB10cksItem[]): ProcessedB10cksItem[] {
  const result: ProcessedB10cksItem[] = []
  let space: number | null = null

  for (const block of rawBlocks) {
    applySpacerStyle(block, space)
    space = null

    if (block.block === 'spacer') {
      space = block.height ?? null
    } else {
      result.push(block)
    }
  }

  return result
}

export function useProcessedBlocks(
  blockResolver: () => ProcessedB10cksItem[] | undefined
): ComputedRef<ProcessedB10cksItem[]> {
  return computed(() => processBlocks(blockResolver ? (blockResolver() ?? []) : []))
}
