import React, { useState } from "react";
import Navbar from "../components_lite/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
// import { RadioGroup } from "../ui/radio-group";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { USER_API_ENDPOINT } from "@/utils/data";
import axios from "axios";

const Login = () => {
  const [input, setInput] = useState({
    email: "",
    password: "",
    role: "student",
  });

    const navigate = useNavigate();


  const eventHandler = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value,
    });
  };

 const submitHandler = async (e) => {
    e.preventDefault();


    try {
      console.log(input);
      // Here you can add your API call to submit the registration data
      const res = await axios.post(`${USER_API_ENDPOINT}/login`, input, {

        headers: {

          "Content-Type": "application/json",
        },
       
        withCredentials: true, // Include credentials if needed
      });

      if (res.data.success) {
        navigate("/login");
        toast.add(res.data.message || "Login successful!");
      }
    } catch (error) {
      console.error("Error during login:", error);
      toast.add(error.response?.data?.message || "Login failed. Please try again.");
    }
  };

  return (
    <div>
      <Navbar />

      <div className="flex items-center justify-center max-w-7xl mx-auto my-7">
        <form
          onSubmit={submitHandler}
          className="w-1/2 border border-gray-400 rounded-md p-5 my-10"
        >
          <h1 className="font-bold text-xl mb-5">Login</h1>

          {/* Email */}
          <div className="my-2">
            <Label htmlFor="email">Email</Label>

            <Input
              id="email"
              type="email"
              name="email"
              value={input.email}
              onChange={eventHandler}
              placeholder="Enter your email"
            />
          </div>

          {/* Password */}
          <div className="my-2">
            <Label htmlFor="password">Password</Label>

            <Input
              id="password"
              type="password"
              name="password"
              value={input.password}
              onChange={eventHandler}
              placeholder="Enter your password"
            />
          </div>

          {/* Role */}
          <div className="flex items-center gap-6 my-4">
            <div className="flex items-center gap-3">
              <Input
                id="student"
                type="radio"
                name="role"
                value="student"
                checked={input.role === "student"}
                onChange={eventHandler}
                className="cursor-pointer"
              />

              <Label htmlFor="student">Student</Label>
            </div>

            <div className="flex items-center gap-3">
              <Input
                id="recruiter"
                type="radio"
                name="role"
                value="recruiter"
                checked={input.role === "recruiter"}
                onChange={eventHandler}
                className="cursor-pointer"
              />

              <Label htmlFor="recruiter">Recruiter</Label>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="bg-blue-500 w-full text-white py-2 my-3 px-4 rounded-md hover:bg-blue-600"
          >
            Login
          </button>

          <p className="text-md text-gray-600 my-2">
            You have no account?{" "}
            <Link
              to="/register"
              className="text-blue-500 hover:underline"
            >
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;