import { Link } from "react-router-dom";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { Avatar, AvatarImage } from "../ui/avatar";
import { LogOut, Menu, User2 } from "lucide-react";
import { useSelector } from "react-redux";
import store from "@/redux/store";

const Navbar = () => {
  const {user} = useSelector((store)=>store.auth);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Jobs", path: "/jobs" },
    { name: "Browse", path: "/browse" },
  ];

  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/" className="shrink-0">
          <h1 className="text-xl font-bold sm:text-2xl">
            Job <span className="text-[#3B82F6]">Portal</span>
          </h1>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          <nav>
            <ul className="flex items-center gap-6">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-sm font-medium text-gray-600 transition-colors hover:text-[#3B82F6]"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {!user ? (
            <div className="flex items-center gap-3">
              <Link to="/login">
                <Button variant="outline">Login</Button>
              </Link>

              <Link to="/register">
                <Button className="bg-red-400 hover:bg-red-500">
                  Register
                </Button>
              </Link>
            </div>
          ) : (
            <UserMenu />
          )}
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </PopoverTrigger>

            <PopoverContent className="mr-4 w-56">
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className="rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-gray-100"
                  >
                    {link.name}
                  </Link>
                ))}

                <div className="my-2 border-t" />

                {!user ? (
                  <div className="flex flex-col gap-2">
                    <Link to="/login">
                      <Button variant="outline" className="w-full">
                        Login
                      </Button>
                    </Link>

                    <Link to="/register">
                      <Button className="w-full bg-red-400 hover:bg-red-500">
                        Register
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <UserMenu />
                )}
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </header>
  );
};

const UserMenu = () => {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Avatar className="cursor-pointer">
          <AvatarImage src="https://github.com/shadcn.png" />
        </Avatar>
      </PopoverTrigger>

      <PopoverContent className="w-72">
        <div className="flex items-start gap-3">
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" />
          </Avatar>

          <div>
            <h3 className="font-semibold">Proshanto</h3>

            <p className="mt-1 text-sm text-muted-foreground">
              Welcome back to your job portal account.
            </p>
          </div>
        </div>

        <div className="mt-4 border-t pt-3">
          <Link to="/profile">
            <Button variant="ghost" className="w-full justify-start gap-2">
              <User2 className="h-4 w-4" />
              View Profile
            </Button>
          </Link>

          <Button variant="ghost" className="w-full justify-start gap-2">
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default Navbar;
