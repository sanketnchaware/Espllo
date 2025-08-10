import { CarTaxiFrontIcon, Search, ShoppingBagIcon, User } from "lucide-react";
import React from "react";

const Navbar = () => {
  const navItems = [
    { label: "Shop", path: "/" },
    { label: "About", path: "/about" },
    { label: "Blog", path: "/blog" },
    { label: "Testimonials", path: "/testimonials" },
  ];
  return (
    <div className="px-10 py-2 fixed top-0 left-0 right-0 z-50 border flex justify-between items-center">
      <h3>ESPLLO</h3>

      <div className="  flex items-center gap-6 ">
        {navItems.map((item) => (
          <a className="" key={item.label} href={item.path}>
            {item.label.toUpperCase()}
          </a>
        ))}
        <div className="flex items-center gap-4">
          <Search />
          <User />
          <ShoppingBagIcon />
          <button className="py-1 px-6   rounded-full border">Login</button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
