import Link from "next/link";
import React from "react";

const navbar = () => {
  return (
    <nav className="w-full h-14 px-6 flex items-center justify-between border-b">
      <div className="font-semibold text-lg">Kiosk One</div>

      <div className="flex gap-6 text-sm">
        <Link href="/" className="hover:underline">
          Home
        </Link>
        <Link href="/about" className="hover:underline">
          About
        </Link>
        <Link href="/contact" className="hover:underline">
          Contact
        </Link>
      </div>
    </nav>
  );
};

export default navbar;
