import { cva, type VariantProps } from 'class-variance-authority'

export { default as Button } from './Button.vue'

export const buttonVariants = cva(
  'cursor-pointer border inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold duration-300 ease-butter transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-secondary/20 text-primary hover:bg-secondary/40',
        primary: 'border-transparent bg-primary text-primary-foreground hover:bg-primary/80',
        outline: 'border-primary/25 bg-elevated/30 backdrop-blur-sm text-primary hover:bg-elevated',
        ghost: 'border-transparent hover:bg-primary/80',
        link: 'border-transparent text-foreground hover:text-primary !px-0',
      },
      size: {
        default: 'px-4 py-2 text-sm rounded',
        xs: 'h-7 px-2 rounded-sm',
        sm: 'h-8 px-3 rounded-sm',
        lg: 'h-10 px-8 text-lg rounded-lg',
        icon: 'h-9 w-9 rounded',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export type ButtonVariants = VariantProps<typeof buttonVariants>
