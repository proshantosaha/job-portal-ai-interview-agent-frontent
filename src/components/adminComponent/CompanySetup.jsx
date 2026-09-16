import React, { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { ArrowLeft, Loader2 } from "lucide-react";
import axios from "axios";
import { COMPANY_API_ENDPOINT } from "@/utils/data";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { useSelector } from "react-redux";
import useGetCompanyById from "../hooks/useGetCompanyById";

const CompanySetup = () => {
    const params = useParams();

useGetCompanyById(params.id);
  const navigate = useNavigate();
  const { singleCompany } = useSelector((store) => store.company);
  const [input, setInput] = useState({
    name: "",
    description: "",
    website: "",
    location: "",
    file: null,
  });

  const [loading, setLoading] = useState(false);

  const changeEventHandler = (e) => {
    setInput({
      ...input,
      [e.target.name]: e.target.value,
    });
  };

  const fileChangeHandler = (e) => {
    setInput({
      ...input,
      file: e.target.files?.[0] || null,
    });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log(input);
    const formData = new FormData();
    formData.append("name", input.name);
    formData.append("description", input.description);
    formData.append("website", input.website);
    formData.append("location", input.location);
    if (input.file) {
      formData.append("file", input.file);
    }

    try {
      setLoading(true)
      const res = await axios.put(
        `${COMPANY_API_ENDPOINT}/update/${params.id}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        },
      );
      if (res?.status === 200 && res?.data?.message) {
        console.log(res.data.message || "Company updated successfully");
        navigate("/admin/companies");
        toast.success(res.data.message || "Company updated successfully");
      } else {
        throw new Error(res?.data?.message || "Failed to update company");
      }
    } catch (error) {
      console.error("Error updating company:", error);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };



useEffect(() => {
  if (singleCompany) {
    setInput({
      name: singleCompany.name || "",
      description: singleCompany.description || "",
      website: singleCompany.website || "",
      location: singleCompany.location || "",
      file: null,
    });
  }
}, [singleCompany]);



  return (
    <div className="mx-auto my-10 max-w-3xl px-4">
      <form className="space-y-5" onSubmit={submitHandler}>
        <div className="flex items-center gap-4">
          {" "}
          <Button
            type="button"
            variant="outline"
            onClick={() => navigate("/admin/companies")}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            <span>Back</span>
          </Button>
          <h1 className="text-2xl font-semibold text-amber-700">
            Company Setup
          </h1>
        </div>

        {/* Company Name */}
        <div>
          <label htmlFor="name">Company Name</label>

          <input
            type="text"
            id="name"
            name="name"
            value={input.name}
            onChange={changeEventHandler}
            placeholder="Enter company name"
            className="mt-2 w-full rounded-md border p-2"
          />
        </div>

        {/* Description */}
        <div>
          <label htmlFor="description">Description</label>

          <textarea
            id="description"
            name="description"
            value={input.description}
            onChange={changeEventHandler}
            placeholder="Enter company description"
            className="mt-2 w-full rounded-md border p-2"
            rows="5"
          />
        </div>

        {/* Website */}
        <div>
          <label htmlFor="website">Website</label>

          <input
            type="text"
            id="website"
            name="website"
            value={input.website}
            onChange={changeEventHandler}
            placeholder="https://example.com"
            className="mt-2 w-full rounded-md border p-2"
          />
        </div>

        {/* Location */}
        <div>
          <label htmlFor="location">Location</label>

          <input
            type="text"
            id="location"
            name="location"
            value={input.location}
            onChange={changeEventHandler}
            placeholder="Enter company location"
            className="mt-2 w-full rounded-md border p-2"
          />
        </div>

        {/* Logo */}
        <div>
          <label htmlFor="file">Company Logo</label>

          <input
            type="file"
            id="file"
            name="file"
            accept="image/*"
            onChange={fileChangeHandler}
            className="mt-2 w-full rounded-md border p-2"
          />
        </div>

        {/* Submit */}
        {loading ? (
            <Button className="w-full my-4">
              {" "}
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait{" "}
            </Button>
          ) : (
            <Button type="submit" className="w-full my-4">
              Update
            </Button>
          )}
      </form>
    </div>
  );
};

export default CompanySetup;
