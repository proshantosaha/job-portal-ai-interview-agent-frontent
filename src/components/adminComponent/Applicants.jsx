import React, { useEffect } from "react";
import {
  Search,
 
} from "lucide-react";

import { Input } from "../ui/input";
import ApplicantsTable from "./ApplicantsTable";
import { APPLICATION_API_ENDPOINT } from "@/utils/data";
import { useParams } from "react-router-dom";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setAllApplicants } from "@/redux/applicationSlice";


const Applicants = () => {

  const params = useParams()
  const dispatch = useDispatch()
  const {applicants} = useSelector((store)=>store.application)
  // Temporary data
 useEffect(()=>{
  const fatchAllApplicants = async()=>{
     try {
    const res = await axios.get(`/${APPLICATION_API_ENDPOINT}/${params._id}/applicants`,{
      withCredentials:true
    })
   
        dispatch(setAllApplicants(res.data.job));
    
  } catch (error) {
    console.log(error)
  }
  }

  fatchAllApplicants()
 
 },[])


  const pendingCount = applicants?.filter(
    (applicant) => applicant.status === "Pending"
  )?.length;

  const acceptedCount = applicants?.filter(
    (applicant) => applicant.status === "Accepted"
  )?.length;

  const rejectedCount = applicants?.filter(
    (applicant) => applicant.status === "Rejected"
  )?.length;
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">
            Applicants
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Manage and review applicants who applied for your jobs.
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            placeholder="Search applicants..."
            className="pl-9"
          />
        </div>
      </div>

      {/* Stats */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg border bg-background p-5 shadow-sm">
          <p className="text-sm text-muted-foreground">
            Total Applicants
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
{applicants?.applications?.length
  ? applicants.applications.length
  : "No applicants"}          </h2>
        </div>

        <div className="rounded-lg border bg-background p-5 shadow-sm">
          <p className="text-sm text-muted-foreground">
            Pending
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
          {pendingCount} 
          </h2>
        </div>

        <div className="rounded-lg border bg-background p-5 shadow-sm">
          <p className="text-sm text-muted-foreground">
            Shortlisted
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
               {acceptedCount}
          </h2>
        </div>

        <div className="rounded-lg border bg-background p-5 shadow-sm">
          <p className="text-sm text-muted-foreground">
            Rejected
          </p>

          <h2 className="mt-2 text-2xl font-semibold">
            {rejectedCount}
          </h2>
        </div>
      </div>

      {/* Applicants Table */}
      <ApplicantsTable applicants={applicants}/>
     
    </div>
  );
};

export default Applicants;