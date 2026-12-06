<script setup lang="ts">
/**
 * Isometric block engine. Cubes are given in grid units (x across, y into the page, z up) and
 * projected to a 2:1 isometric SVG. Each cube drops into place in draw order once the drawing
 * scrolls into view; hovering a cube lifts it. Purely decorative.
 */
export interface IsoCube {
  x: number
  y: number
  z: number
  tone?: 'base' | 'brand' | 'ghost'
}

const props = withDefaults(defineProps<{ cubes?: IsoCube[]; floor?: number }>(), {
  floor: 0,
})

const HALF_W = 26
const HALF_H = 15
const DEPTH = 30

/** The b10cks mark (5×5) stood upright: logo rows become height. */
const MARK: ReadonlyArray<readonly [number, number]> = [
  [0, 0], [0, 1], [0, 2], [0, 3], [2, 0], [3, 0], [2, 2],
  [4, 1], [4, 2], [4, 3], [1, 4], [2, 4], [3, 4], [4, 4],
]
const BRAND_CELLS = new Set(['2,2', '0,0', '4,4'])

const defaultCubes: IsoCube[] = MARK.map(([x, row]) => ({
  x,
  y: 0,
  z: 4 - row,
  tone: BRAND_CELLS.has(`${x},${row}`) ? 'brand' : 'base',
}))

const sorted = computed(() =>
  [...(props.cubes ?? defaultCubes)].sort((a, b) => a.x + a.y - (b.x + b.y) || a.z - b.z)
)

function project({ x, y, z }: IsoCube) {
  return { sx: (x - y) * HALF_W, sy: (x + y) * HALF_H - z * DEPTH }
}

const points = (list: Array<[number, number]>) => list.map(([a, b]) => `${a},${b}`).join(' ')

const faces = computed(() =>
  sorted.value.map((cube, index) => {
    const { sx, sy } = project(cube)
    const mid = sy + HALF_H
    const low = sy + 2 * HALF_H
    return {
      key: `${cube.x}-${cube.y}-${cube.z}`,
      index,
      tone: cube.tone ?? 'base',
      top: points([[sx, sy], [sx + HALF_W, mid], [sx, low], [sx - HALF_W, mid]]),
      left: points([[sx - HALF_W, mid], [sx, low], [sx, low + DEPTH], [sx - HALF_W, mid + DEPTH]]),
      right: points([[sx, low], [sx + HALF_W, mid], [sx + HALF_W, mid + DEPTH], [sx, low + DEPTH]]),
    }
  })
)

/** A faint floor of tiles under the cubes, sized to their footprint plus a margin. */
const floorTiles = computed(() => {
  if (props.floor <= 0) return []
  const xs = sorted.value.map((c) => c.x)
  const ys = sorted.value.map((c) => c.y)
  const tiles: string[] = []
  for (let x = Math.min(...xs) - props.floor; x <= Math.max(...xs) + props.floor; x++) {
    for (let y = Math.min(...ys) - props.floor; y <= Math.max(...ys) + props.floor; y++) {
      const { sx, sy } = project({ x, y, z: -1 })
      const top = sy
      tiles.push(points([[sx, top], [sx + HALF_W, top + HALF_H], [sx, top + 2 * HALF_H], [sx - HALF_W, top + HALF_H]]))
    }
  }
  return tiles
})

const viewBox = computed(() => {
  const all = [...sorted.value, ...(props.floor > 0 ? sorted.value.map((c) => ({ ...c, z: -1 })) : [])]
  const xs = all.flatMap((c) => {
    const { sx } = project(c)
    return [sx - HALF_W, sx + HALF_W]
  })
  const ys = all.flatMap((c) => {
    const { sy } = project(c)
    return [sy, sy + 2 * HALF_H + DEPTH]
  })
  const pad = props.floor > 0 ? HALF_W * (props.floor + 1) : 12
  const minX = Math.min(...xs) - pad
  const minY = Math.min(...ys) - 60
  return `${minX} ${minY} ${Math.max(...xs) - minX + pad} ${Math.max(...ys) - minY + pad / 2}`
})

const gradientId = useId()
</script>

<template>
  <svg
    v-reveal
    :viewBox="viewBox"
    class="iso block h-auto w-full overflow-visible"
    aria-hidden="true"
  >
    <defs>
      <linearGradient
        :id="`${gradientId}-top`"
        x1="0"
        y1="0"
        x2="1"
        y2="1"
      >
        <stop
          offset="0"
          stop-color="oklch(0.36 0.012 268)"
        />
        <stop
          offset="1"
          stop-color="oklch(0.27 0.01 268)"
        />
      </linearGradient>
      <linearGradient
        :id="`${gradientId}-brand`"
        x1="0"
        y1="0"
        x2="1"
        y2="1"
      >
        <stop
          offset="0"
          stop-color="oklch(0.84 0.11 238)"
        />
        <stop
          offset="1"
          stop-color="oklch(0.66 0.16 248)"
        />
      </linearGradient>
    </defs>
    <g class="iso-floor">
      <polygon
        v-for="(tile, i) in floorTiles"
        :key="i"
        :points="tile"
        fill="none"
        stroke="oklch(1 0 0 / 6%)"
        stroke-width="0.75"
      />
    </g>
    <g
      v-for="face in faces"
      :key="face.key"
      :class="['iso-cube', `iso-${face.tone}`]"
      :style="{ '--i': face.index }"
    >
      <polygon
        :points="face.left"
        class="iso-left"
      />
      <polygon
        :points="face.right"
        class="iso-right"
      />
      <polygon
        :points="face.top"
        class="iso-top"
        :fill="face.tone === 'brand' ? `url(#${gradientId}-brand)` : `url(#${gradientId}-top)`"
      />
    </g>
  </svg>
</template>

<style scoped>
.iso-cube {
  transform-box: fill-box;
  transition: transform 0.6s var(--ease-spring);
}

.iso-cube polygon {
  stroke: oklch(1 0 0 / 13%);
  stroke-width: 0.75;
  stroke-linejoin: round;
}

.iso-left {
  fill: oklch(0.2 0.008 268);
}

.iso-right {
  fill: oklch(0.155 0.006 268);
}

.iso-brand .iso-left {
  fill: oklch(0.46 0.14 252);
}

.iso-brand .iso-right {
  fill: oklch(0.36 0.12 255);
}

.iso-brand polygon {
  stroke: oklch(0.85 0.1 238 / 45%);
}

.iso-brand {
  filter: drop-shadow(0 0 18px oklch(0.7 0.155 247 / 35%));
}

.iso-ghost polygon {
  fill: oklch(1 0 0 / 2%);
  stroke: oklch(1 0 0 / 16%);
  stroke-dasharray: 3 3;
}

.iso-cube:hover {
  transform: translateY(-8px);
}

:root[data-js] .iso[data-reveal='out'] .iso-cube {
  opacity: 0;
}

.iso[data-reveal='in'] .iso-cube {
  animation: iso-drop 0.9s var(--ease-spring) backwards;
  animation-delay: calc(var(--i) * 55ms + 150ms);
}

@keyframes iso-drop {
  from {
    opacity: 0;
    transform: translateY(-70px);
  }
  40% {
    opacity: 1;
  }
}

@media (prefers-reduced-motion: reduce) {
  :root[data-js] .iso[data-reveal='out'] .iso-cube {
    opacity: 1;
  }
}
</style>
