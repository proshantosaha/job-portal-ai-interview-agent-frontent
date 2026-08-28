import React from "react";
import { Button } from "../ui/button";
import { PiBuildingOfficeBold } from "react-icons/pi";
import { Search } from "lucide-react";

const Header = () => {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col items-center gap-6 text-center">
          
          <div className="flex items-center gap-2 rounded-full bg-red-100 px-4 py-2 text-sm font-medium text-red-500">
            <PiBuildingOfficeBold className="text-lg" />
            <span>Explore Thousands of Jobs</span>
          </div>

          <h1 className="text-4xl font-bold leading-tight md:text-6xl">
            Search, Apply &
            <br />
            Get Your{" "}
            <span className="text-red-500">Dream Job</span>
          </h1>

          <p className="max-w-2xl text-sm leading-7 text-gray-600 md:text-base">
            Start your career with us. We provide the best job opportunities
            for you. Discover your dream job and take the first step towards a
            successful career.
          </p>

          <div className="flex w-full max-w-2xl items-center rounded-full border border-gray-300 bg-white p-1 pl-4 shadow-lg">
            <Search className="mr-3 text-gray-400" size={20} />

            <input
              type="text"
              placeholder="Search jobs, companies or locations"
              className="w-full bg-transparent py-2 outline-none"
            />

            <Button className="rounded-full bg-red-500 px-6 py-5 text-white hover:bg-red-600">
              Search
            </Button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Header;