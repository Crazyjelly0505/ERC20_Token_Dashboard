"use client";

import { NextPage } from "next";

const Home: NextPage = () => {
  return (
    <main className="relative w-full min-h-screen bg-[url('/home.png')] bg-cover bg-center overflow-hidden">
      <div className="absolute inset-0 bg-black/25"></div>

      <div className="relative flex flex-col items-center pt-[15vh] text-white px-10">
        <h1 className="text-7xl font-black text-center drop-shadow-2xl racking-tighter">ERC20_Token DApp</h1>
      </div>
    </main>
  );
};

export default Home;
