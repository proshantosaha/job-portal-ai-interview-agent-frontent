import React from "react";
import { Link } from "react-router-dom";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { Avatar, AvatarImage } from "../ui/avatar";
import { LogOut, User2 } from "lucide-react";

const Navbar = () => {
    const user = false; // Replace with your authentication logic   

  return (
    <div className="bg-white shadow-md">
      <div className=" mx-auto max-w-7xl  h-16 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-center">
            job <span className="text-[#3B82F6]">portal</span>
          </h1>
        </div>
        <div className="flex items-center gap-10">
          <ul className="flex items-center gap-6">
            <li>Home</li>
            <li>Job</li>

            <li>Browse</li>
          </ul>
            {!user ? (   
                <div className="flex items-center gap-4">
                <Link to="/login">
                  <Button variant="outline">Login</Button>
                </Link>
                <Link to="/register">
                  <Button className="bg-red-400 hover:bg-red-500">Register</Button>
                </Link>
                </div>
            ) : (
                 <Popover>
            <PopoverTrigger asChild>
              <Avatar className="cursor-pointer">
                <AvatarImage src="https://github.com/shadcn.png" />
              </Avatar>
            </PopoverTrigger>
            <PopoverContent className="w-80">
              <div className="flex items-center gap-4 space-y-2">
                <Avatar className="cursor-pointer">
                  <AvatarImage src="https://github.com/shadcn.png" />
                </Avatar>
                <div>
                  <h3 className="font-medium text-lg">proshanto </h3>
                  <p className="text-sm text-muted-foreground">
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Laboriosam beatae suscipit repellat accusamus recusandae hic
                    quam dolores quas, dolore quasi magni modi, ratione tenetur
                    cumque. Ad cum ea neque facilis?
                  </p>
                </div>
              </div>
              <div className="flex flex-col text-gray-400  ">
                <div className="flex items-center gap-2 cursor-pointer">
                    <User2 className="w-4 h-4">
                        </User2>  
                  <Button variant="link">View Profile</Button>
                </div>
                <div className="flex items-center gap-2 cursor-pointer">
                    <LogOut className="w-4 h-4">
                        </LogOut>
                  <Button variant="link"> Logout </Button>
                </div>
              </div>
            </PopoverContent>
          </Popover>
            )}
        
        </div>
      </div>
    </div>
  );
};

export default Navbar;
