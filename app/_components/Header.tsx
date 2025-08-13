import { Facebook, Instagram, Mail, MapPin, Twitter } from "lucide-react";
import HeaderMenu from "./HeaderMenu";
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
export default function Header() {
  return (
    <header className="relative">
      <div className="bg-primary text-white flex items-center leading-7">
        <div className="container m-auto px-4 py-3 flex flex-col sm:flex-row justify-between">
          <div className="flex flex-wrap gap-x-6">
            <div className="flex gap-2 items-center">
              <MapPin className="shrink-0" color="white" size={16} />
              <p>55 Main Street, 2nd Block, USA</p>
            </div>
            <div className="flex gap-2 items-center">
              <Mail className="shrink-0" color="white" size={16} />
              <p>demo@example.com</p>
            </div>
          </div>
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
      <HeaderMenu />
    </header>
  );
}
