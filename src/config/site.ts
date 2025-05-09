interface NavItem {
  title: string
  href: string
}

interface SiteConfig {
  name: string
  mainNav: NavItem[]
}

export const siteConfig: SiteConfig = {
  name: "Environmental Awareness Initiative",
  mainNav: [
    {
      title: "Home",
      href: "/",
    },
    {
      title: "Campaigns",
      href: "/campaigns",
    },
    {
      title: "Resources",
      href: "/resources",
    },
    {
      title: "About",
      href: "/about",
    },
    {
      title: "Contact",
      href: "/contact",
    },
  ],
} 