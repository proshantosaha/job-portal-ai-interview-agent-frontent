
import React, { useEffect, useState } from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import CompanyTable from "./CompanyTable";
import { useNavigate } from "react-router-dom";
import AdminJobTable from "./AdminJobTable";
import useGetAllAdminJobs from "../hooks/useGetAllAdminJobs";
import { useDispatch } from "react-redux";
import { setSearchJobByText } from "@/redux/jobSlice";

const AdminJobs = () => {
  const navigate = useNavigate();
  useGetAllAdminJobs()
    const [input, setInput] = useState("");
  const dispatch = useDispatch();


    useEffect(() => {
    dispatch(setSearchJobByText(input));
  }, [input]);

  return (
      <div className="mx-auto my-20 max-w-7xl px-4">
      <div className="mb-6 flex items-center justify-between gap-4">
        <Input
          className="max-w-sm"
          placeholder="Search companies..."
          onChange={(e)=> setInput(e.target.value)}

        />

        <Button className="px-6" onClick={() => {
          navigate("/admin/jobs/create");
        }}>
         Post new job
        </Button>
      </div>

      <AdminJobTable />
    </div>
  );
};

export default AdminJobs;
