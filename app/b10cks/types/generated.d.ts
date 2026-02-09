export interface B10cksItem {
  id: string
  block: string
}

export type B10cksAsset = {
  url: string
  data: Record<string, never>
  metadata: {
    width: number
    height: number
  }
  id: string
  size: number
  type: 'asset'
  filename: string
  extension: string
  full_path: string
  mime_type: string
}

export type B10cksLink =
  | {
      url: string
      type: 'url'
      target?: '_self' | '_blank' | '_parent' | '_top'
      rel?: string
    }
  | {
      email: string
      type: 'email'
    }
  | {
      type: 'internal'
      url: string
      title: string
      content: string
      target?: '_self' | '_blank' | '_parent' | '_top'
    }

export interface B10cksPage extends B10cksItem {
  body?: Array<
    | B10cksSimpletext
    | B10cksMedia
    | B10cksMediaContainer
    | B10cksFeatureLinksGroup
    | B10cksPage
    | B10cksSideBySide
    | B10cksNumberHighlights
  >
  meta?: any
  theme?: 'lighter' | 'light' | 'dark' | 'darker' | 'contrast'
  background?: 'white' | 'light' | 'dark' | 'black'
}

export interface B10cksConfig extends B10cksItem {
  menu?: Array<B10cksFooterMenu | B10cksSimpleMenuItem>
  actions?: B10cksButton[]
  mainMenu?: Array<B10cksMenuitem | B10cksMegaMenu>
  menuText?: string
  siteName?: string
  copyright?: string
  footerMenu?: B10cksFooterMenu[]
  footerText?: string
  footerLinks?: B10cksSimpleMenuItem[]
  socialLinks?: string
  socialHeader?: string
}

export interface B10cksMenu extends B10cksItem {
  items?: B10cksMenuitem[]
  header?: string
}

export interface B10cksMenuitem extends B10cksItem {
  icon?: string
  link?: B10cksLink
  label?: string
  description?: string
}

export interface B10cksButton extends B10cksItem {
  link?: B10cksLink
  size: 'default' | 'xs' | 'sm' | 'lg'
  label?: string
  variant: 'default' | 'primary' | 'outline' | 'ghost' | 'link'
  disabled?: boolean
}

export interface B10cksSimpletext extends B10cksItem {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  align?: 'left' | 'center' | 'right'
  header?: string
  layout?: 'side' | 'default'
  actions?: B10cksButton[]
  bodytext?: string
  position?: 'default' | '2-8' | '3-9' | '4-10' | '6-12' | '7-13' | '8-14' | 'narrow'
  subheader?: string
}

export interface B10cksMedia extends B10cksItem {
  loop?: boolean
  media: B10cksAsset
}

export interface B10cksSideBySide extends B10cksItem {
  fullA?: boolean
  columnA?: Array<
    | B10cksSimpletext
    | B10cksMedia
    | B10cksMediaContainer
    | B10cksFeatureLinksGroup
    | B10cksButton
    | B10cksFeatureLinkItem
    | B10cksNumberFeature
  >
  columnB?: Array<
    | B10cksSimpletext
    | B10cksMedia
    | B10cksMediaContainer
    | B10cksFeatureLinksGroup
    | B10cksButton
    | B10cksFeatureLinkItem
    | B10cksNumberFeature
  >
  orientation: 'a-b' | 'b-a'
}

export interface B10cksMediaContainer extends B10cksItem {
  glow?: number
  loop?: boolean
  media: B10cksAsset
  cornerBug?: B10cksAsset
  aspectRatio: '16x9' | '4x3' | '1x1' | '5x4' | '4x5' | '3x4' | '3x2'
  cornerBugPosition?: 'tl' | 'tr' | 'br' | 'bl'
}

export interface B10cksMegaMenu extends B10cksItem {
  name?: string
  items?: Array<B10cksMenu | B10cksMenuitem>
}

export interface B10cksSimpleMenuItem extends B10cksItem {
  link?: B10cksLink
  label: string
}

export interface B10cksFooterMenu extends B10cksItem {
  items?: B10cksSimpleMenuItem[]
  header?: string
}

export interface B10cksFeatureLinksGroup extends B10cksItem {
  items?: B10cksFeatureLinkItem[]
  header?: string
}

export interface B10cksFeatureLinkItem extends B10cksItem {
  icon?: string
  link?: B10cksLink
  badge?: string
  label?: string
  accent?: 'primary' | 'accent-1' | 'accent-2' | 'accent-3' | 'accent-4' | 'muted' | 'secondary'
  description?: string
}

export interface B10cksNumberFeature extends B10cksItem {
  icon?: string
  number?: number
  content?: string
}

export interface B10cksNumberHighlights extends B10cksItem {
  items?: B10cksNumberFeature[]
  accent?:
    | 'primary'
    | 'accent-1'
    | 'accent-2'
    | 'accent-3'
    | 'accent-4'
    | 'muted'
    | 'secondary'
    | 'null'
  header: string
  content?: string
  subheader?: string
}
