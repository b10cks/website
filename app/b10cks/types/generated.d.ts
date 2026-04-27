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
    },
    id: string
    size: number
    type: "asset"
    filename: string
    extension: string
    full_path: string
    mime_type: string
}

export type B10cksLink = {
  url: string;
  type: 'url'
  target?: '_self' | '_blank' | '_parent' | '_top'
  rel?: string
} | {
  email: string
  type: 'email'
} | {
  type: 'internal'
  url: string
  title: string
  content: string
  target?: '_self' | '_blank' | '_parent' | '_top'
}

export interface B10cksRichTextMark {
  type: string
  attrs?: Record<string, unknown>
}

export interface B10cksRichTextNode {
  type: string
  attrs?: Record<string, unknown>
  content?: B10cksRichTextNode[]
  marks?: B10cksRichTextMark[]
  text?: string
}

export interface B10cksRichText {
  type: 'doc'
  content?: B10cksRichTextNode[]
}

export type B10cksMeta = {
  title?: string
  description?: string
  canonical?: string
  robots?: string
  ogTitle?: string
  ogDescription?: string
  ogImage?: B10cksAsset | null
}

export type B10cksTableCell = string | number | boolean | null

export interface B10cksTableRow {
  id: string
  cells: Record<string, B10cksTableCell>
}

export interface B10cksTable {
  header: Record<string, string>
  rows: B10cksTableRow[]
}

export interface B10cksPage extends B10cksItem {
	body?: Array<B10cksSimpletext | B10cksMedia | B10cksMediaContainer | B10cksFeatureLinksGroup | B10cksAccordion | B10cksImageList | B10cksPage | B10cksCredits | B10cksOverlapHero | B10cksSideBySide | B10cksContentOverImage | B10cksNumberHighlights | B10cksSection | B10cksBentoGrid | B10cksAccordion | B10cksPricingTable | B10cksCardsScrollSection | B10cksQuotesSlider>
	meta?: B10cksMeta
	theme?: 'lighter' | 'light' | 'dark' | 'darker' | 'contrast'
	background?: 'white' | 'light' | 'dark' | 'black'
}

export interface B10cksConfig extends B10cksItem {
	menu?: Array<B10cksFooterMenu | B10cksSimpleMenuItem>
	actions?: B10cksButton[]
	ogImage?: B10cksAsset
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
	badge?: string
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
	accent?: 'primary' | 'secondary' | 'accent-1' | 'accent-2' | 'accent-3' | 'accent-4' | 'muted'
	header?: string
	layout?: 'side' | 'default'
	actions?: B10cksButton[]
	bodytext?: string
	position?: 'default' | '2-8' | '3-9' | '4-10' | '6-12' | '7-13' | '8-14' | 'narrow'
	subheader?: string
}

export interface B10cksCredits extends B10cksItem {
	logo?: B10cksAsset
	content?: Array<B10cksButton | B10cksDefinitionItem | B10cksFeatureLinkItem | B10cksNumberFeature | B10cksFaq | B10cksSimpletext | B10cksDefinitionItem>
}

export interface B10cksDefinitionItem extends B10cksItem {
	term: string
	definition?: string
}

export interface B10cksOverlapHero extends B10cksItem {
	content?: Array<B10cksSimpletext | B10cksMedia | B10cksMediaContainer | B10cksFeatureLinksGroup | B10cksAccordion | B10cksImageList | B10cksPage | B10cksCredits | B10cksOverlapHero | B10cksSideBySide | B10cksContentOverImage | B10cksNumberHighlights | B10cksSection | B10cksBentoGrid | B10cksAccordion | B10cksPricingTable | B10cksCardsScrollSection | B10cksQuotesSlider>
	overlap?: Array<B10cksSimpletext | B10cksMedia | B10cksMediaContainer | B10cksFeatureLinksGroup | B10cksAccordion | B10cksImageList | B10cksPage | B10cksCredits | B10cksOverlapHero | B10cksSideBySide | B10cksContentOverImage | B10cksNumberHighlights | B10cksSection | B10cksBentoGrid | B10cksAccordion | B10cksPricingTable | B10cksCardsScrollSection | B10cksQuotesSlider>
}

export interface B10cksMedia extends B10cksItem {
	loop?: boolean
	media: B10cksAsset
}

export interface B10cksSideBySide extends B10cksItem {
	fullA?: boolean
	columnA?: Array<B10cksSimpletext | B10cksMedia | B10cksMediaContainer | B10cksFeatureLinksGroup | B10cksAccordion | B10cksImageList | B10cksButton | B10cksDefinitionItem | B10cksFeatureLinkItem | B10cksNumberFeature | B10cksFaq>
	columnB?: Array<B10cksSimpletext | B10cksMedia | B10cksMediaContainer | B10cksFeatureLinksGroup | B10cksAccordion | B10cksImageList | B10cksButton | B10cksDefinitionItem | B10cksFeatureLinkItem | B10cksNumberFeature | B10cksFaq>
	orientation: 'a-b' | 'b-a'
}

export interface B10cksContentOverImage extends B10cksItem {
	media: B10cksAsset
	content?: Array<B10cksSimpletext | B10cksMedia | B10cksMediaContainer | B10cksFeatureLinksGroup | B10cksAccordion | B10cksImageList | B10cksPage | B10cksCredits | B10cksOverlapHero | B10cksSideBySide | B10cksContentOverImage | B10cksNumberHighlights | B10cksSection | B10cksBentoGrid | B10cksAccordion | B10cksPricingTable | B10cksCardsScrollSection | B10cksQuotesSlider>
	imageHeight?: string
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
	accent?: 'primary' | 'secondary' | 'accent-1' | 'accent-2' | 'accent-3' | 'accent-4' | 'muted'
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
	unit?: string
	accent?: 'primary' | 'secondary' | 'accent-1' | 'accent-2' | 'accent-3' | 'accent-4' | 'muted'
	number?: number
	content?: string
}

export interface B10cksNumberHighlights extends B10cksItem {
	items?: B10cksNumberFeature[]
	accent?: 'primary' | 'accent-1' | 'accent-2' | 'accent-3' | 'accent-4' | 'muted' | 'secondary' | 'null'
	header: string
	content?: string
	subheader?: string
}

export interface B10cksSection extends B10cksItem {
	top?: boolean
	accent?: 'primary' | 'secondary' | 'accent-1' | 'accent-2' | 'accent-3' | 'accent-4'
	bottom?: boolean
	content?: Array<B10cksItem>
	padding?: 'sm' | 'md' | 'lg' | 'xl'
	background?: B10cksBackground[]
}

export interface B10cksBentoGrid extends B10cksItem {
	cols: number
	items?: B10cksBentoGridItem[]
}

export interface B10cksAccordion extends B10cksItem {
	items?: B10cksFaq[]
	header?: string
}

export interface B10cksFaq extends B10cksItem {
	answer: string
	question: string
}

export interface B10cksPricingTable extends B10cksItem {
	intro?: string
	header?: string
	subheader?: string
}

export interface B10cksBentoGridItem extends B10cksItem {
	cols: number
	rows: number
	items?: Array<B10cksSimpletext | B10cksMedia | B10cksMediaContainer | B10cksFeatureLinksGroup | B10cksAccordion | B10cksImageList>
	background?: B10cksBackground[]
}

export interface B10cksBackground extends B10cksItem {
	mask?: 'radial' | 'radial-bottom' | 'linear-bottom'
	bgSize?: 'sm' | 'lg'
	background?: 'dark' | 'grid' | 'dots' | 'stripes' | 'cross'
}

export interface B10cksCardsScrollSection extends B10cksItem {
	cards?: B10cksCard[]
	fullA?: boolean
	orientation: 'a-b' | 'b-a'
}

export interface B10cksCard extends B10cksItem {
	media?: Array<B10cksMedia | B10cksMediaContainer>
	content?: Array<B10cksSimpletext | B10cksMedia | B10cksMediaContainer | B10cksFeatureLinksGroup | B10cksAccordion | B10cksImageList>
}

export interface B10cksQuote extends B10cksItem {
	logo?: B10cksAsset
	asset?: B10cksAsset
	header?: string
	content?: string
	subheader?: string
}

export interface B10cksQuotesSlider extends B10cksItem {
	quotes?: B10cksQuote[]
}

export interface B10cksImageList extends B10cksItem {
	header?: string
	images?: Array<B10cksAsset>
	content?: string
}

export interface B10cksLlms extends B10cksItem {
	content?: string
}

