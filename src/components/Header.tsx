"use client";

import { MagnifyingGlassIcon, UserCircleIcon } from "@heroicons/react/24/solid";
import Image from "next/image";
import Avatar from "react-avatar";

export default function Header() {
  return (
    <header>
      <div className="flex flex-col md:flex-row items-center justify-between p-5 bg-gray-500/10 rounded-b-2xl">
        <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-br from-pink-500 to-[#0055D1] -z-50 rounded-md filter blur-3xl opacity-50" />
        <Image
          src="https://links.papareact.com/c2cdd5"
          alt="Trello Logo"
          width={300}
          height={100}
          className="w-44 md:w56 pb-10 md:pb-0 object-contain"
        />
        <div className="flex items-center gap-3 flex-1 justify-end w-full">
          {/* Search box */}
          <form className="flex items-center space-x-5 bg-white rounded-md shadow-md flex-1 md:flex-initial px-3 py-2.5">
            <MagnifyingGlassIcon className="w-6 h-6 text-gray-400" />
            <input
              type="text"
              placeholder="Search"
              className="flex-1 outline-none "
            />
            <button type="submit" hidden>
              Search
            </button>
          </form>
          {/* Avatar */}
          <Avatar
            name="Gabriel Andrade"
            className="w-10 h-10"
            size="40"
            round
          />
        </div>
      </div>
      <div className="flex items-center justify-center px-5 py-2 md:py-5">
        <p className="flex items-center text-sm pr-5 shadow-xl rounded-xl w-fit bg-white italic max-w-3xl text-[#0055D1] p-3">
          <UserCircleIcon className="inline-block h-10 w-10 text-[#0055D1] mr-2" />
          GPT is summarizing your tasks for the day...
        </p>
      </div>
    </header>
  );
}
