"use client";

import Image from "next/image";
import { RainbowKitCustomConnectButton } from "./scaffold-eth";

export const Header = () => {
  return (
    <div className="fixed top-0 left-0 w-full navbar bg-pink-200/60 px-4 z-50 h-16 shadow-md backdrop-blur-md">
      <div className="navbar-start flex">
        <Image src="/logo.png" alt="Home Logo" width={40} height={40} className="rounded-full object-cover"></Image>
        <span className="ml-2">Dashboard</span>
      </div>

      <div className="navbar-end">
        <RainbowKitCustomConnectButton />
      </div>
    </div>
  );
};
