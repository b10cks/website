import Discord from '~/assets/icons/social/discord.svg?component'
import GithubLogo from '~/assets/icons/social/github.svg?component'
import LinkedInLogo from '~/assets/icons/social/linkedin.svg?component'
import XLogo from '~/assets/icons/social/x.svg?component'
import YouTubeLogo from '~/assets/icons/social/youtube.svg?component'

const socialImages: Record<string, string> = {
  discord: Discord,
  github: GithubLogo,
  linkedin: LinkedInLogo,
  youtube: YouTubeLogo,
  x: XLogo,
}

export default function getSocialImage(url: string): {
  icon: string | undefined
  url: string
  name: string
} {
  const { hostname } = new URL(url)
  const [, name] = hostname.match(/(?:.+\.)?(.*)(?:\..+)/) || [undefined, '']
  return {
    icon: socialImages[name.toLowerCase()],
    url,
    name,
  }
}
