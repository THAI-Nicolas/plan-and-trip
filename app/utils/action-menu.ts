import type { DropdownMenuItem } from '@nuxt/ui'

export interface ActionMenuItem extends Pick<DropdownMenuItem, 'label' | 'color' | 'disabled'> {
  opensPanel?: boolean
  onSelect: () => void
}
