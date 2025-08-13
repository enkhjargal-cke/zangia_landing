"use client";
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

import Image from "next/image";
import SearchComponent from "./SearchComponent";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
export default function HeaderMenu() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <nav className="bg-white shadow sticky top-0 z-50 h-20 flex justify-center items-center">
      <div className="container px-4 py-3 flex justify-between items-center">
        <Image
          src={"/images/logo.webp"}
          alt="logo"
          className="w-auto h-7"
          width={200}
          height={100}
        />
        <div className="flex gap-2">
          <div className="hidden lg:flex gap-2 items-center">
            <NavigationMenu viewport={false}>
              <NavigationMenuList>
                {navMenus.map((menu, i) => (
                  <NavigationMenuItem key={i}>
                    {menu.children ? (
                      <>
                        <NavigationMenuTrigger className="uppercase font-bold">
                          {menu.title}
                        </NavigationMenuTrigger>
                        <NavigationMenuContent>
                          {menu.children.map((subMenu, j) => (
                            <NavigationMenuLink
                              className="w-max"
                              key={j}
                              href={subMenu.href}
                            >
                              {subMenu.title}
                            </NavigationMenuLink>
                          ))}
                        </NavigationMenuContent>
                      </>
                    ) : (
                      <NavigationMenuLink
                        className="uppercase font-bold"
                        href={menu.href}
                      >
                        {menu.title}
                      </NavigationMenuLink>
                    )}
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          <SearchComponent />
          <Button className="uppercase">Get started</Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                className="lg:hidden"
                aria-label="Toggle menu"
                onMouseDown={() => setIsOpen(!isOpen)}
              >
                {isOpen ? <X size={28} /> : <Menu size={28} />}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-full">
              <ul className="flex flex-col gap-2">
                {navMenus.map((menu, i) =>
                  menu.children ? (
                    <DropdownMenu key={i}>
                      <DropdownMenuTrigger asChild>
                        <DropdownMenuItem key={menu.title} asChild>
                          <a href={menu.href}>{menu.title}</a>
                        </DropdownMenuItem>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="w-full">
                        {menu.children.map((subMenu) => (
                          <DropdownMenuItem key={subMenu.title} asChild>
                            <a href={subMenu.href}>{subMenu.title}</a>
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  ) : (
                    <DropdownMenuItem key={i} asChild>
                      <a href={menu.href}>{menu.title}</a>
                    </DropdownMenuItem>
                  )
                )}
              </ul>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  );
}

const navMenus = [
  {
    title: "Home",
    children: [
      { title: "Sub menu 1", href: "/submenu1" },
      { title: "Sub menu 2", href: "/submenu2" },
    ],
  },
  { title: "About Us", href: "/about" },
  {
    title: "Services",
    children: [
      { title: "Sub service 1", href: "/subservice1" },
      { title: "Sub service 2", href: "/subservice2" },
    ],
  },
  {
    title: "Pages",
    children: [
      { title: "Sub page 1", href: "/subpage1" },
      { title: "Sub page 2", href: "/subpage2" },
    ],
  },
  {
    title: "Blog",
    children: [
      { title: "Sub blog 1", href: "/subblog1" },
      { title: "Sub blog 2", href: "/subblog2" },
    ],
  },
  { title: "Contact us", href: "/contact" },
];
