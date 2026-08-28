import React, { useState } from "react";
import Navbar from "../components_lite/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { RadioGroup } from "../ui/radio-group";
import { Link, useNavigate } from "react-router-dom";
import { USER_API_ENDPOINT } from "@/utils/data";
import axios from "axios";
import { toast } from "sonner";
import { useDispatch, useSelector } from "react-redux";
import { setLoading } from "@/redux/authSlice";
// import { toast } from "../ui/toast";

const Registration = () => {
  const [input, setInput] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "student",
    file: null,
    phoneNumber: "",
  });

  const navigate = useNavigate();
     const dispatch = useDispatch();

  const { loading } = useSelector((store) => store.auth);

  const eventHandler = (e) => {
    const { name, value } = e.target;
    setInput((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const fileHandler = (e) => {
    const file = e.target.files?.[0] || null;
    setInput((prev) => ({
      ...prev,
      file,
    }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();
  console.log("INPUT STATE:", input);

    const formData = new FormData();

    formData.append("fullName", input.fullName);
    formData.append("email", input.email);
    formData.append("password", input.password);
    formData.append("role", input.role);
    formData.append("phoneNumber", input.phoneNumber);

    if (input.file) {
      formData.append("file", input.file);
    }

    // Check FormData
    for (const [key, value] of formData.entries()) {
      console.log(key, value);
    }

    try {
      dispatch(setLoading(true)); // Set loading state to true before the API call
      const res = await axios.post(`${USER_API_ENDPOINT}/register`, formData, {
        withCredentials: true,
      });

      if (res.data.success) {
        toast.success(res.data.message || "Registration successful!");
        navigate("/login");
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Registration failed. Please try again.",
      );
    } finally {
      dispatch(setLoading(false)); // Set loading state to false after the API call
    }
  };

  return (
    <div>
      <div className="flex items-center justify-center max-w-7xl mx-auto my-7">
        <form
          onSubmit={submitHandler}
          className="w-1/2 border border-gray-400 rounded-md p-5 my-10"
        >
          <h1 className="font-bold text-xl mb-5">Registration</h1>

          {/* Name */}
          <div className="my-2">
            <Label htmlFor="name">Name</Label>

            <Input
              id="name"
              type="text"
              name="fullName"
              value={input.fullName}
              onChange={eventHandler}
              placeholder="Enter your name"
            />
          </div>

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

          {/* Phone */}
          <div className="my-2">
            <Label htmlFor="phone">Phone Number</Label>

            <Input
              id="phone"
              type="tel"
              name="phoneNumber"
              value={input.phoneNumber}
              onChange={eventHandler}
              placeholder="Enter your phone number"
            />
          </div>

          {/* Role */}
          <div className="flex items-center gap-6 my-4">
            <div className="flex items-center gap-2">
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

            <div className="flex items-center gap-2">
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

          {/* Profile Photo */}
          <div className="flex items-center gap-2">
            <Label htmlFor="file">Profile Photo</Label>

            <Input
              id="file"
              type="file"
              accept="image/*"
              className="cursor-pointer"
              onChange={fileHandler}
            />
          </div>

          {/* Submit */}
       {loading ? (
           <div className="flex items-center justify-center my-10">
            <div className="spinner-border animate-spin inline-block w-8 h-8 border-4 rounded-full text-blue-500" role="status">
              <span className="sr-only">Loading...</span>
                
            </div>
           </div>
          ) : (
             <button type="submit" className="bg-blue-500 w-full text-white py-2 my-3 px-4 rounded-md hover:bg-blue-600">
            Register
          </button>
          )}

          <p className="text-md text-gray-600 my-2">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-500 hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Registration;
