<script setup lang="ts">
import type { B10cksButton } from '~/b10cks/types'
import type { ButtonVariant } from '~/components/atoms/UiButton.vue'

const props = defineProps<{ block: B10cksButton }>()

const toLink = useB10cksLink()
const link = computed(() => toLink(props.block.link))

const variant = computed<ButtonVariant>(
  () =>
    (
      ({
        primary: 'primary',
        default: 'secondary',
        outline: 'secondary',
        ghost: 'ghost',
        link: 'ghost',
      }) as const
    )[props.block.variant] ?? 'secondary'
)

const size = computed(
  () => (({ xs: 'sm', sm: 'sm', default: 'md', lg: 'lg' }) as const)[props.block.size] ?? 'md'
)
</script>

<template>
  <UiButton
    v-if="link && !block.disabled"
    v-editable="block"
    :to="link.to"
    :target="link.target"
    :variant="variant"
    :size="size"
    :arrow="block.arrow ?? 'none'"
  >
    {{ block.label }}
  </UiButton>
</template>
