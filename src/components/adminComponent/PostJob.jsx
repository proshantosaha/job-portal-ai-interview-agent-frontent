import React, { useState } from "react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { toast } from "sonner";
import { useSelector } from "react-redux";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import axios from "axios";
import { JOB_API_ENDPOINT } from "@/utils/data";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";

const PostJob = () => {
  const [input, setInput] = useState({
    title: "",
    description: "",
    requirements: "",
    location: "",
    salary: "",
    jobType: "",
    position: "",
    companyId: "",
    experience: "",
  });

  const navigate = useNavigate();
  const { companies } = useSelector((store) => store.company);
  const [loading, setLoading] = useState(false);

  console.log(companies);
  const changeEventHandler = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value,
    });
  };

  const selectChangeHandler = (value) => {
    const selectedCompany = companies.find(
      (company) => company.name.toLowerCase() === value,
    );

    setInput({ ...input, companyId: selectedCompany._id });
  };

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      const res = await axios.post(`${JOB_API_ENDPOINT}/post`, input, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });

      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/admin/jobs");
      } else{
         toast.error(res.data.message);
        navigate("/admin/jobs");
      }

      res();
    } catch (error) {
      toast.success(error.response.data.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto my-10 max-w-4xl px-4">
      <div className="rounded-lg border bg-background p-6 shadow-sm">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold">Post a New Job</h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Create a new job posting for your company.
          </p>
        </div>

        <form
          onSubmit={submitHandler}
          className="grid grid-cols-1 gap-5 md:grid-cols-2"
        >
          {/* Title */}
          <div>
            <Label htmlFor="title">Job Title</Label>

            <Input
              id="title"
              type="text"
              name="title"
              value={input.title}
              placeholder="e.g. Frontend Developer"
              className="my-1 focus-visible:ring-0 focus-visible:ring-offset-0 hover:shadow-md hover:shadow-blue-400/30"
              onChange={changeEventHandler}
            />
          </div>

          {/* Location */}
          <div>
            <Label htmlFor="location">Location</Label>

            <Input
              id="location"
              type="text"
              name="location"
              value={input.location}
              placeholder="e.g. Dhaka, Bangladesh"
              className="my-1 focus-visible:ring-0 focus-visible:ring-offset-0 hover:shadow-md hover:shadow-blue-400/30"
              onChange={changeEventHandler}
            />
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <Label htmlFor="description">Job Description</Label>

            <Textarea
              id="description"
              name="description"
              value={input.description}
              placeholder="Describe the job role and responsibilities..."
              className="my-1 focus-visible:ring-0 focus-visible:ring-offset-0 hover:shadow-md hover:shadow-blue-400/30"
              onChange={changeEventHandler}
            />
          </div>

          {/* Requirements */}
          <div className="md:col-span-2">
            <Label htmlFor="requirements">Requirements</Label>

            <Textarea
              id="requirements"
              name="requirements"
              value={input.requirements}
              placeholder="JavaScript, React, Node.js, MongoDB"
              className="my-1 focus-visible:ring-0 focus-visible:ring-offset-0 hover:shadow-md hover:shadow-blue-400/30"
              onChange={changeEventHandler}
            />

            <p className="mt-1 text-xs text-muted-foreground">
              Separate requirements using commas.
            </p>
          </div>

          {/* Salary */}
          <div>
            <Label htmlFor="salary">Salary</Label>

            <Input
              id="salary"
              type="number"
              name="salary"
              value={input.salary}
              placeholder="e.g. 50000"
              className="my-1 focus-visible:ring-0 focus-visible:ring-offset-0 hover:shadow-md hover:shadow-blue-400/30"
              onChange={changeEventHandler}
            />
          </div>

          {/* Job Type */}
          <div>
            <Label htmlFor="jobType">Job Type</Label>

            <Input
              id="jobType"
              type="text"
              name="jobType"
              value={input.jobType}
              placeholder="e.g. Full Time"
              className="my-1 focus-visible:ring-0 focus-visible:ring-offset-0 hover:shadow-md hover:shadow-blue-400/30"
              onChange={changeEventHandler}
            />
          </div>

          {/* Position */}
          <div>
            <Label htmlFor="position">Position</Label>

            <Input
              id="position"
              type="number"
              name="position"
              value={input.position}
              placeholder="e.g. 2"
              className="my-1 focus-visible:ring-0 focus-visible:ring-offset-0 hover:shadow-md hover:shadow-blue-400/30"
              onChange={changeEventHandler}
            />
          </div>

          {/* Experience */}
          <div>
            <Label htmlFor="experience">Experience</Label>

            <Input
              id="experience"
              type="text"
              name="experience"
              value={input.experience}
              placeholder="e.g. 2-3 years"
              className="my-1 focus-visible:ring-0 focus-visible:ring-offset-0 hover:shadow-md hover:shadow-blue-400/30"
              onChange={changeEventHandler}
            />
          </div>

         

       

          <div>
            {" "}
            {companies.length > 0 && (
              <Select onValueChange={selectChangeHandler}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a company" />
                </SelectTrigger>

                <SelectContent>
                  <SelectGroup>
                    {companies.map((company) => (
                      <SelectItem
                        key={company._id}
                        value={company.name.toLowerCase()}
                      >
                        {company.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            )}
          </div>

          {/* Submit */}
          <div className="md:col-span-2">
            {loading ? (
              <Button type="submit" disabled className="w-full">
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Please wait...
              </Button>
            ) : (
              <Button
                type="submit"
                disabled={companies?.length === 0}
                className="w-full"
              >
                Post Job
              </Button>
            )}

            {companies?.length === 0 && (
              <p className="my-3 text-center text-sm font-bold text-gray-600">
                * Please register a company to post jobs *
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostJob;
