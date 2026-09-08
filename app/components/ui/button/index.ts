import { cva, type VariantProps } from 'class-variance-authority'

export { default as Button } from './Button.vue'

/**
 * Buttons are drawn objects like everything else on the page: near-square corners, a real
 * hairline, and an arrow that steps in the direction it points when you hover it.
 *
 * The radius is 2px rather than 0. Truly square buttons read as disabled input fields next to the
 * hairline panels around them; 2px is enough to say "control" and too little to say "card".
 *
 * The gap is generous on purpose — label left, arrow right — so a CTA has the proportions of a
 * labelled control on a drawing rather than of a tight pill.
 */
export const buttonVariants = cva(
  'cursor-pointer border inline-flex items-center justify-center gap-4 whitespace-nowrap font-semibold duration-300 ease-butter transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 [&_.btn-arrow]:transition-transform [&_.btn-arrow]:duration-300 [&_.btn-arrow]:ease-butter',
  {
    variants: {
      variant: {
        default: 'border-transparent bg-secondary/20 text-primary hover:bg-secondary/40',
        primary:
          'border-primary bg-primary text-primary-foreground hover:bg-white hover:border-white hover:shadow-[0_0_0_4px_color-mix(in_oklab,var(--primary)_8%,transparent)]',
        outline:
          'border-border-strong bg-elevated/30 text-primary hover:border-[var(--color-mark)] hover:bg-elevated',
        ghost: 'border-transparent hover:bg-primary/80',
        link: 'border-transparent text-foreground hover:text-primary !px-0 gap-2',
      },
      size: {
        default: 'px-5 py-2.5 text-sm rounded-[2px]',
        xs: 'h-7 px-2 gap-2 text-xs rounded-[2px]',
        sm: 'h-8 px-3 gap-2 text-xs rounded-[2px]',
        lg: 'h-12 px-7 text-base rounded-[2px]',
        icon: 'h-9 w-9 gap-0 rounded-[2px]',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export type ButtonVariants = VariantProps<typeof buttonVariants>
