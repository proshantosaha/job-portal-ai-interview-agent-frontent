import React, { useState } from "react";
import Navbar from "../components_lite/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Link } from "react-router-dom";

const Registration = () => {
    const  [input, setInput] = useState({
    fullName: "",
    email: "",
    password: "",
    role: "student",
    file:"",
    phoneNumber:"",
  })


  const eventHandler = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value
    });
  };

  const fileHandler = (e) => {
    setInput({
      ...input,
      file: e.target.files?.[0]
    });
  }

  const submitHandler = async(e) => {
    e.preventDefault();
    console.log(input);
  };


  return (
    <div>
      <Navbar></Navbar>
      <div className=" flex  items-center justify-center max-w-7xl mx-auto my-7">
        <form
         onsubmit={submitHandler}
          className=" w-1/2 border border-gray-400 rounded-md p-5 my-10"
        >
          <h1 className="font-bold text-xl mb-5">Registration</h1>

          <div className="my-2">
            <Label htmlFor="name" value={input.fullName} name="fullName" onChange={eventHandler}>
              Name
            </Label>
            <Input id="name" type="text" placeholder="Enter your name" />
          </div>
          <div className="my-2">
            <Label htmlFor="email" value={input.email} name="email" onChange={eventHandler}>
              Email
            </Label>
            <Input id="email" type="email" placeholder="Enter your email" />
          </div>
          <div className="my-2">
            <Label htmlFor="password" value={input.password} name="password" onChange={eventHandler}>
              Password
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter your password"
            />
          </div>

          <div className="my-2">
            <Label htmlFor="phone" value={input.phoneNumber} name="phoneNumber" onChange={eventHandler}>
              Phone Number
            </Label>
            <Input
              id="phone"
              type="tel"
              placeholder="Enter your phone number"
            />
          </div>

          <div className=" flex items-center justify-between">
            <RadioGroup className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <Input
                  type="radio"
                  name="role"
                  value="student"
                  checked={input.role === "student"}
                  onChange={eventHandler}
                  className="cursor-pointer"
                />     
                
                <Label htmlFor="r1" value={input.role} onChange={eventHandler}>
                  Student
                </Label>
              </div>
              <div className="flex items-center gap-3">
                <Input
                  type="radio"
                  name="role"
                  value="recruiter"
                  className="cursor-pointer"
                  checked={input.role === "recruiter"}
                  onChange={eventHandler}
                />
                <Label htmlFor="r2" value={input.role} onChange={eventHandler}>
                  Recruiter
                </Label>
              </div>
            </RadioGroup>
          </div>
          <div className="flex items-center gap-2">
            <Label value={input.file} onChange={fileHandler}>
              Profile Photo
            </Label>
            <Input type="file" accept="image/*" className="cursor-pointer" onChange={fileHandler} />
          </div>

          <button type="submit" className="bg-blue-500 w-full text-white py-2 my-3 px-4 rounded-md hover:bg-blue-600">
            Register
          </button>

          {/* already have an account? */}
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
