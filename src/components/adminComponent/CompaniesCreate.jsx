
import React, { useState } from "react";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";
import { useNavigate } from "react-router-dom";
import { COMPANY_API_ENDPOINT } from "@/utils/data";
import axios from "axios";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import { setSingleCompany } from "@/redux/companySlice";

const CompaniesCreate = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [companyName, setCompanyName] = useState("");
  // const [description, setDescription] = useState("");
  // const [website, setWebsite] = useState("");
  // const [location, setLocation] = useState("");
  // const [logo, setLogo] = useState("");
  const [loading, setLoading] = useState(false);

  const registerNewCompany = async (e) => {
    e.preventDefault();

    if (!companyName.trim()) {
      toast.error("Company name is required");
      return;
    }

    // if (!description.trim()) {
    //   toast.error("Company description is required");
    //   return;
    // }

    try {
      setLoading(true);

      const res = await axios.post(
        `${COMPANY_API_ENDPOINT}/register`,
        {
          companyName: companyName.trim(),
          // description: description.trim(),
          // website: website.trim(),
          // location: location.trim(),
          // logo: logo.trim(),
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );

      if (res?.data?.success) {
        toast.success(
          res.data.message || "Company created successfully"
        );

        dispatch(setSingleCompany(res.data.company));

        const companyId = res.data.company?._id;

        if (companyId) {
          navigate(`/admin/companies/${companyId}`);
        } else {
          navigate("/admin/companies");
        }
      }
    } catch (error) {
      console.error("Error creating company:", error);

      toast.error(
        error.response?.data?.message ||
          "Failed to create company"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto my-12 max-w-3xl px-4">
      <div className="rounded-lg border bg-white p-6 shadow-sm">

        <h1 className="mb-1 text-2xl font-semibold">
          Create Company
        </h1>

        <p className="mb-6 text-sm text-gray-500">
          Add a new company to your portal.
        </p>

        <form
          className="space-y-5"
        >

          {/* Company Name */}
          <div>
            <Label htmlFor="name">
              Company Name
            </Label>

            <Input
              id="name"
              name="name"
              value={companyName}
              onChange={(e) =>
                setCompanyName(e.target.value)
              }
              placeholder="Enter company name"
              className="mt-2"
            />
          </div>

          {/* Description */}
          {/* <div>
            <Label htmlFor="description">
              Description
            </Label>

            <Textarea
              id="description"
              name="description"
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
              placeholder="Enter company description"
              className="mt-2"
            />
          </div> */}

          {/* Website */}
          {/* <div>
            <Label htmlFor="website">
              Website
            </Label>

            <Input
              id="website"
              name="website"
              value={website}
              onChange={(e) =>
                setWebsite(e.target.value)
              }
              placeholder="https://example.com"
              className="mt-2"
            />
          </div> */}

          {/* Location */}
          {/* <div>
            <Label htmlFor="location">
              Location
            </Label>

            <Input
              id="location"
              name="location"
              value={location}
              onChange={(e) =>
                setLocation(e.target.value)
              }
              placeholder="Enter company location"
              className="mt-2"
            />
          </div> */}

          {/* Logo */}
          {/* <div>
            <Label htmlFor="logo">
              Logo URL
            </Label>

            <Input
              id="logo"
              name="logo"
              value={logo}
              onChange={(e) =>
                setLogo(e.target.value)
              }
              placeholder="Enter logo URL"
              className="mt-2"
            />
          </div> */}

          {/* Buttons */}
          <div className="flex justify-end gap-3 border-t pt-6">

            <Button
              type="button"
              variant="outline"
              onClick={() =>
                navigate("/admin/companies")
              }
              disabled={loading}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              disabled={loading}
              onClick={registerNewCompany}

            >
              Continue
            </Button>

          </div>
        </form>

      </div>
    </div>
  );
};

export default CompaniesCreate;

