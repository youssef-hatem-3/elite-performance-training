import { Button } from '@/components/ui/button'
import { INSTAGRAM_DM_URL } from '@/constants/links'
import fullLogo from '@/assets/images/fullLogo.png'
import miniLogo from '@/assets/images/miniLogo.png'
import { Link } from "@tanstack/react-router";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from '@/components/ui/navigation-menu'

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'

import { Menu } from 'lucide-react'

interface NavItem {
  label: string
  href: string
}

const navItems: NavItem[] = [
  {
    label: 'Programs',
    href: '#programs',
  },
  {
    label: 'Results',
    href: '#results',
  },
  {
    label: 'FAQ',
    href: '#faq',
  }
]

export function Navbar() {
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

      <a href="/" aria-label="Home" className="shrink-0">
        <img src={miniLogo} alt="" className="block h-10 w-auto" />
      </a>

        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList className="gap-4 lg:gap-6">
            {navItems.map((item) => (
              <NavigationMenuItem key={item.label}>
                <NavigationMenuLink
                  href={item.href}
                  className="bg-transparent px-3 py-2 text-sm font-semibold text-muted-foreground hover:bg-transparent hover:text-foreground"
                >
                  {item.label}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <Button asChild className="hidden rounded-full bg-primary px-8 font-bold text-primary-foreground hover:bg-primary-hover md:inline-flex">
          <a
            href={INSTAGRAM_DM_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Join Now
          </a>
        </Button>

        <Sheet>
          <SheetTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="text-foreground md:hidden"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>

          <SheetContent
            side="right"
            className="bg-background text-foreground"
          >
            <SheetHeader>
              <SheetTitle className="text-foreground">
                Menu
              </SheetTitle>
            </SheetHeader>

            <div className="mt-6 flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className=" px-5 text-lg font-medium text-secondary-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <Button asChild className="mt-4 mx-4 w-fit rounded-full bg-primary px-8 font-bold text-primary-foreground hover:bg-primary-hover">
              <a
                href={INSTAGRAM_DM_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Join Now
              </a>
            </Button>
          </SheetContent>
        </Sheet>

      </div>
    </header>
  )
}
