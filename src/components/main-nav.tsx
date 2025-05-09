import Link from "next/link"

interface NavItem {
  title: string
  href: string
}

interface MainNavProps {
  items: NavItem[]
}

export function MainNav({ items }: MainNavProps) {
  return (
    <nav className="flex items-center space-x-6">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="text-sm font-medium text-white hover:text-white/80 transition-colors"
        >
          {item.title}
        </Link>
      ))}
    </nav>
  )
} 