
import { useNavigate, useParams } from "react-router-dom";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { APPLICATION_API_ENDPOINT, JOB_API_ENDPOINT } from "../../utils/data.js";
import {
  BriefcaseBusiness,
  Building2,
  Clock3,
  MapPin,
  Users,
  Wallet,
} from "lucide-react";
// import useGetSingleJob from "../hooks/useGetSingleJob";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import { setSingleJob } from "@/redux/jobSlice";

const Description = () => {
  const params = useParams();
    const navigate = useNavigate();

  const jobId = params.id;
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { singleJob } = useSelector((store) => store.job);
    const { user } = useSelector((store) => store.auth);


  const isIntiallyApplied =
    singleJob?.application?.some(
      (application) => application.applicant === user?._id
    ) || false;
  const [isApplied, setIsApplied] = useState(isIntiallyApplied);

   const applyJobHandler = async () => {
    if (!user) {
      toast.error("Please login to apply for this job");
      navigate("/login");
      return;
    }
    try {
      const res = await axios.get(
        `${APPLICATION_API_ENDPOINT}/apply/${jobId}`,
        { withCredentials: true }
      );
      if (res.data.success) {
        setIsApplied(true);
        const updateSingleJob = {
          ...singleJob,
          applications: [...singleJob.applications, { applicant: user?._id }],
        };
        dispatch(setSingleJob(updateSingleJob));
        console.log(res.data);
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error.message);
      toast.error(error.response.data.message);
    }
  };
 

  useEffect(() => {
    const fetchSingleJob = async () => {
      setLoading(true);
      setError(null);
      dispatch(setSingleJob(null));

      try {
        const response = await axios.get(`${JOB_API_ENDPOINT}/jobs/${jobId}`, {
          withCredentials: true,
        });
        if(response.data.status){
          dispatch(setSingleJob(response.data.job)  );
          setIsApplied(
            response.data.job?.applications?.some(
              (application) => application.applicant === user?._id
            ) 
          );
        }else{
          setError(response.data.message);
        }
      } catch (error) {
        console.error(error);
        setError("Failed to fetch job details.");
      } finally {
        setLoading(false);
      }
    };

    fetchSingleJob();
  }, [jobId,dispatch]);



  return (
    <section className="mx-auto my-8 max-w-7xl px-4">
      <div className="grid gap-8 lg:grid-cols-3">

        {/* ================= JOB DESCRIPTION ================= */}
        <main className="lg:col-span-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">

            {/* Job Header */}
            <div className="border-b pb-6">

              <p className="text-sm font-medium text-[#6A38C2]">
                Job Details
              </p>

              <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
                {singleJob?.title}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-500">

                {/* Company */}
                <span className="flex items-center gap-1.5">
                  <Building2 className="h-4 w-4" />
                  {singleJob?.company?.name || "Company"}
                </span>

                {/* Location */}
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" />
                  {singleJob?.location || "Location"}
                </span>

                {/* Posted Date */}
                <span className="flex items-center gap-1.5">
                  <Clock3 className="h-4 w-4" />

                  {singleJob?.createdAt
                    ? `Posted ${new Date(
                        singleJob.createdAt
                      ).toLocaleDateString()}`
                    : "Recently Posted"}
                </span>
              </div>

              {/* Badges */}
              <div className="mt-5 flex flex-wrap gap-2">

                {/* Job Type */}
                <Badge
                  variant="secondary"
                  className="bg-purple-50 px-3 py-1 text-[#6A38C2]"
                >
                  {singleJob?.jobType}
                </Badge>

                {/* Work Mode */}
                <Badge
                  variant="secondary"
                  className="bg-red-50 px-3 py-1 text-red-500"
                >
                  {singleJob?.jobType === "Remote" ? "Remote" : singleJob?.location}
                </Badge>

                {/* Position */}
                <Badge
                  variant="secondary"
                  className="bg-blue-50 px-3 py-1 text-blue-500"
                >
                  {singleJob?.position} Positions
                </Badge>
              </div>
            </div>

            {/* ================= JOB DESCRIPTION ================= */}
            <section className="mt-8">
              <h2 className="text-xl font-bold text-gray-900">
                Job Description
              </h2>

              <p className="mt-3 whitespace-pre-line text-sm leading-7 text-gray-600 md:text-base">
                {singleJob?.description}
              </p>
            </section>

            {/* ================= REQUIREMENTS ================= */}
            <section className="mt-8">
              <h2 className="text-xl font-bold text-gray-900">
                Requirements
              </h2>

              {singleJob?.requirements?.length > 0 ? (
                <ul className="mt-4 space-y-3 text-sm leading-6 text-gray-600 md:text-base">
                  {singleJob?.requirements.map((requirement, index) => (
                    <li
                      key={index}
                      className="flex gap-3"
                    >
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#6A38C2]" />

                      <span>{requirement}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 text-sm text-gray-500">
                  No requirements provided.
                </p>
              )}
            </section>

            {/* ================= JOB INFORMATION ================= */}
            <section className="mt-8 border-t pt-8">
              <h2 className="text-xl font-bold text-gray-900">
                Job Information
              </h2>

              <div className="mt-5 grid gap-4 sm:grid-cols-3">

                {/* Job Type */}
                <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                  <div className="flex items-center gap-2 text-gray-500">
                    <BriefcaseBusiness className="h-4 w-4" />

                    <span className="text-sm">
                      Job Type
                    </span>
                  </div>

                  <p className="mt-2 font-semibold text-gray-900">
                    {singleJob?.jobType}
                  </p>
                </div>

                {/* Salary */}
                <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                  <div className="flex items-center gap-2 text-gray-500">
                    <Wallet className="h-4 w-4" />

                    <span className="text-sm">
                      Salary
                    </span>
                  </div>

                  <p className="mt-2 font-semibold text-[#FF6B00]">
                    ${singleJob?.salary}
                  </p>
                </div>

                {/* Applications */}
                <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
                  <div className="flex items-center gap-2 text-gray-500">
                    <Users className="h-4 w-4" />

                    <span className="text-sm">
                      Applications
                    </span>
                  </div>

                  <p className="mt-2 font-semibold text-[#6A38C2]">
                    {singleJob?.applications?.length || 0} Applicants
                  </p>
                </div>
              </div>
            </section>
          </div>
        </main>

        {/* ================= JOB OVERVIEW ================= */}
        <aside>
          <div className="sticky top-5 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

            <h2 className="text-xl font-bold text-gray-900">
              Job Overview
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Everything you need to know about this position.
            </p>

            {/* Overview Items */}
            <div className="mt-6 space-y-5">

              {/* Salary */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-orange-50 p-2">
                    <Wallet className="h-4 w-4 text-[#FF6B00]" />
                  </div>

                  <span className="text-sm text-gray-500">
                    Salary
                  </span>
                </div>

                <Badge
                  variant="ghost"
                  className="font-semibold text-[#FF6B00]"
                >
                  ${singleJob?.salary}
                </Badge>
              </div>

              {/* Location */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-blue-50 p-2">
                    <MapPin className="h-4 w-4 text-blue-500" />
                  </div>

                  <span className="text-sm text-gray-500">
                    Location
                  </span>
                </div>

                <span className="text-sm font-medium text-gray-900">
                  {singleJob?.location || "Location"}
                </span>
              </div>

              {/* Experience */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-gray-100 p-2">
                    <Clock3 className="h-4 w-4 text-gray-500" />
                  </div>

                  <span className="text-sm text-gray-500">
                    Experience
                  </span>
                </div>

                <span className="text-sm font-medium text-gray-900">
                  {singleJob?.experience}+ Years
                </span>
              </div>

              {/* Job Type */}
              <div className="flex items-center justify-between gap-4">

                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-purple-50 p-2">
                    <BriefcaseBusiness className="h-4 w-4 text-[#6A38C2]" />
                  </div>

                  <span className="text-sm text-gray-500">
                    Job Type
                  </span>
                </div>

                <Badge
                  variant="ghost"
                  className="font-semibold text-[#6A38C2]"
                >
                  {singleJob?.jobType}
                </Badge>
              </div>

              {/* Work Mode */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-red-50 p-2">
                    <Building2 className="h-4 w-4 text-red-500" />
                  </div>

                  <span className="text-sm text-gray-500">
                    Work Mode
                  </span>
                </div>

                <Badge
                  variant="ghost"
                  className="font-semibold text-red-500"
                >
                  {singleJob?.jobType === "Remote" ? "Remote" : "On-site"}
                </Badge>
              </div>

              {/* Positions */}
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-lg bg-blue-50 p-2">
                    <Users className="h-4 w-4 text-blue-500" />
                  </div>

                  <span className="text-sm text-gray-500">
                    Positions
                  </span>
                </div>

                <Badge
                  variant="ghost"
                  className="font-semibold text-blue-500"
                >
                  {singleJob?.position}
                </Badge>
              </div>
            </div>

            {/* Apply Button */}
            <div className="mt-7 border-t pt-6">
              <Button
                onClick={isApplied ? null : applyJobHandler}
                disabled={isApplied}
                className="h-12 w-full rounded-lg bg-[#6A38C2] font-semibold text-white shadow-sm transition-all hover:bg-[#5a2fa8] hover:shadow-md disabled:cursor-not-allowed disabled:bg-gray-400"
              >
                {isApplied
                  ? "Already Applied"
                  : "Apply Now"}
              </Button>

              {!isApplied && (
                <p className="mt-3 text-center text-xs text-gray-500">
                  Make sure your profile and resume are updated
                  before applying.
                </p>
              )}
            </div>


            
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Description;
