"use client"
import {Navbar, NavbarBrand, NavbarContent, NavbarItem, Button} from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {siteConfig} from "@/config/site.config";

export default function Header() {
  const pathname = usePathname();

  const getNavItems = () => {
    return siteConfig.navItems.map((item) => {
      const isActive = pathname === item.url;

      return (
        <NavbarItem key={item.url}>
          <Link
            href={item.url}
            className={`
                  px-3 py-1 border 
                  border-transparent rounded-md
                  ${isActive ? "text-blue-500" : "text-foreground"}
                  hover:text-blue-300
                  hover:border-blue-300
                  transition-colors 
                  transition-border
                  duration-200
                `}>
            {item.label}
          </Link>
        </NavbarItem>
      )
    })
  }

  return (
    <Navbar position="static">
      <NavbarBrand>
        <Link href="/" className="flex gap-1">
          <Image
            src='/logo.png'
            alt={siteConfig.title}
            width="26"
            height="26"
            priority
          />
          <p className="font-bold text-inherit">
            {siteConfig.title}
          </p>
        </Link>
      </NavbarBrand>
      <NavbarContent className="hidden sm:flex gap-4" justify="center">
        {getNavItems()}
      </NavbarContent>
      <NavbarContent justify="end">
        <NavbarItem className="hidden lg:flex">
          <Link href="#">Логин</Link>
        </NavbarItem>
        <NavbarItem>
          <Button as={Link} color="primary" href="#" variant="flat">
            Регистрация
          </Button>
        </NavbarItem>
      </NavbarContent>
    </Navbar>
  );
}
