<script setup lang="ts">
import type { B10cksStatPanel } from './types'

defineProps<{ block: B10cksStatPanel }>()
</script>

<template>
  <aside
    v-editable="block"
    class="border-b border-border pb-8 md:border-r md:border-b-0 md:pr-10 md:pb-0"
  >
    <div
      v-if="block.brand || block.note"
      class="flex items-center justify-between gap-4 border-b border-border pb-5 text-lg font-semibold text-primary"
    >
      <span v-editable-field="{ id: block.id, field: 'brand' }">{{ block.brand }}</span>
      <small
        v-if="block.note"
        v-editable-field="{ id: block.id, field: 'note' }"
        class="text-[11px] font-normal text-muted-foreground"
        >{{ block.note }}</small
      >
    </div>

    <dl
      v-for="stat in block.stats"
      :key="stat.id"
      v-editable="stat"
      class="border-b border-border py-5"
    >
      <dt
        v-editable-field="{ id: stat.id, field: 'term' }"
        class="font-mono text-[28px] leading-none tracking-[-0.02em] text-primary"
      >
        {{ stat.term }}
      </dt>
      <dd
        v-if="stat.definition"
        v-editable-field="{ id: stat.id, field: 'definition' }"
        class="mt-2 text-xs text-muted-foreground"
      >
        {{ stat.definition }}
      </dd>
    </dl>

    <div
      v-if="block.list?.length"
      class="border-b border-border py-5"
    >
      <p
        v-if="block.listHeader"
        v-editable-field="{ id: block.id, field: 'listHeader' }"
        class="eyebrow mb-3"
      >
        {{ block.listHeader }}
      </p>
      <ul>
        <li
          v-for="item in block.list"
          :key="item.id"
          v-editable="item"
          class="flex items-center justify-between gap-4 py-1 font-mono text-[11px] text-muted-foreground"
        >
          <span v-editable-field="{ id: item.id, field: 'label' }">{{ item.label }}</span>
          <Icon
            :name="item.icon || 'lucide:check'"
            aria-hidden="true"
            class="size-3 shrink-0 text-accent"
          />
        </li>
      </ul>
    </div>

    <p
      v-if="block.foot"
      v-editable-field="{ id: block.id, field: 'foot' }"
      class="pt-5 text-[11px] leading-[1.6] text-muted-foreground"
    >
      {{ block.foot }}
    </p>
  </aside>
</template>
