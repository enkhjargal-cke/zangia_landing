import {
  Clock8,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Image from "next/image";
const contactInfos = [
  {
    icon: <MapPin size={16} />,
    text: "374 Williamson Tunnels River, KY 41465",
  },
  {
    href: "https://x.com",
    icon: <Phone size={16} />,
  },
  {
    href: "info@gmail.com",
    icon: <Mail size={16} />,
  },
  {
    href: "10:00 - 18:00",
    icon: <Clock8 size={16} />,
  },
];
const socialLinks = [
  {
    href: "https://facebook.com",
    icon: <Facebook size={16} />,
  },
  {
    href: "https://x.com",
    icon: <Twitter size={16} />,
  },
  {
    href: "https://instagram.com",
    icon: <Instagram size={16} />,
  },
];
export default function Footer() {
  return (
    <footer>
      <div className="bg-[url(/images/black_back.jpg)] bg-cover bg-center relative">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-3">
            <div className="flex flex-col gap-8 text-white">
              <div className="text-2xl font-bold">
                Let`s start working together get in touch!
              </div>
              <Button className="uppercase self-start">get started now</Button>
            </div>
            <div className="flex flex-col gap-8">
              <h1 className="text-lg font-bold text-white">
                Contact Information
              </h1>
              <div className="flex flex-col gap-4">
                {contactInfos.map((info, index) => (
                  <a
                    key={index}
                    href={info.href || "#"}
                    className="flex items-center gap-2 text-primary"
                  >
                    {info.icon}
                    <span className="text-white">{info.text || info.href}</span>
                  </a>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-8">
              <h1 className="text-lg font-bold text-white">
                Subscribe newletter
              </h1>
              <div className="flex flex-col gap-4">
                <p className="text-white">
                  The charms of pleasure of the empact by desire na nana lorem
                  gesh
                </p>
                <Input
                  className="bg-gray-800 border-gray-800"
                  placeholder="Email Address"
                />
                <Button className="uppercase self-start">Subscribe now</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-primary text-white flex items-center leading-7">
        <div className="container mx-auto px-4 py-3 flex flex-col gap-2 sm:flex-row justify-between">
          <div className="text-sm">Copyright © 2024. All Rights Reserved.</div>
          <Image
            src={"/images/logo.webp"}
            alt="logo"
            className="w-auto h-7 self-start"
            width={200}
            height={100}
          />
          <div className="flex gap-2 items-center">
            <p>Follow Us :</p>
            {socialLinks.map((link, i) => (
              <a
                key={i}
                href={link.href}
                target="_blank"
                className="text-white hover:scale-125 transition-transform duration-300"
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
