
import { Link, useNavigate } from "react-router-dom";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../ui/popover";
import { Button } from "../ui/button";
import { Avatar, AvatarImage } from "../ui/avatar";
import { LogOut, User2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { toast } from "sonner";
import { setUser } from "@/redux/authSlice";
import { USER_API_ENDPOINT } from "@/utils/data";

const Navbar = () => {
  const { user } = useSelector((store) => store.auth);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Jobs", path: "/jobs" },
    { name: "Browse", path: "/browse" },
  ];

  const logoutHandler = async () => {
    try {
      const res = await axios.post(
        `${USER_API_ENDPOINT}/logout`,
        {},
        {
          withCredentials: true,
        }
      );

      if (res.data.success) {
        dispatch(setUser(null));
        toast.success(res.data.message);
        navigate("/");
      }
    } catch (error) {
      console.log("Logout Error:", error);

      toast.error(
        error.response?.data?.message || "Logout failed"
      );
    }
  };

  return (
    <header className="border-b bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">

        {/* Logo */}
        <Link to="/">
          <h1 className="text-2xl font-bold sm:text-3xl">
            Job <span className="text-[#3B82F6]">Portal</span>
          </h1>
        </Link>

        <div className="flex items-center gap-8">

          {/* Navigation */}
          <nav>
            <ul className="flex items-center gap-6">

              {/* Recruiter Links */}
              {user && user.role === "recruiter" ? (
                <>
                  <li>
                    <Link
                      to="/admin/companies"
                      className="text-sm font-medium text-gray-600 transition-colors hover:text-[#3B82F6]"
                    >
                      Companies
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/admin/jobs"
                      className="text-sm font-medium text-gray-600 transition-colors hover:text-[#3B82F6]"
                    >
                      Jobs
                    </Link>
                  </li>

                  <li>
                    <Link
                      to="/admin/dashboard"
                      className="text-sm font-medium text-gray-600 transition-colors hover:text-[#3B82F6]"
                    >
                      Dashboard
                    </Link>
                  </li>
                </>
              ) : (

                /* Normal Navigation */
                navLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-sm font-medium text-gray-600 transition-colors hover:text-[#3B82F6]"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))

              )}

            </ul>
          </nav>

          {/* Auth Section */}
          {!user ? (
            <div className="flex items-center gap-3">

              <Link to="/login">
                <Button variant="outline">
                  Login
                </Button>
              </Link>

              <Link to="/register">
                <Button className="bg-red-400 hover:bg-red-500">
                  Register
                </Button>
              </Link>

            </div>
          ) : (
            <Popover>

              <PopoverTrigger asChild>
                <Avatar className="cursor-pointer">
                  <AvatarImage
                    src={
                      user?.profile?.profilePhoto ||
                      "https://github.com/shadcn.png"
                    }
                    alt={user?.fullName || "Profile"}
                  />
                </Avatar>
              </PopoverTrigger>

              <PopoverContent className="w-80">

                {/* User Info */}
                <div className="flex items-start gap-4">

                  <Avatar>
                    <AvatarImage
                      src={
                        user?.profile?.profilePhoto ||
                        "https://github.com/shadcn.png"
                      }
                      alt={user?.fullName || "Profile"}
                    />
                  </Avatar>

                  <div>
                    <h3 className="font-medium">
                      {user?.fullName}
                    </h3>

                    <p className="text-sm text-muted-foreground">
                      {user?.profile?.bio ||
                        "Welcome back to Job Portal"}
                    </p>
                  </div>

                </div>

                {/* Actions */}
                <div className="mt-4 border-t pt-3">


                   {user && user.role === "student" && (

                  <Link to="/profile">
                    <Button
                      variant="ghost"
                      className="w-full justify-start gap-2"
                    >
                      <User2 className="h-4 w-4" />
                      View Profile
                    </Button>
                  </Link>
                   )}
                  <Button
                    onClick={logoutHandler}
                    variant="ghost"
                    className="w-full justify-start gap-2"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </Button>

                </div>

              </PopoverContent>

            </Popover>
          )}

        </div>
      </div>
    </header>
  );
};

export default Navbar;

