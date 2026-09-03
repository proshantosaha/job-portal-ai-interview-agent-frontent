import { setSingleJob } from "@/redux/jobSlice";
import { JOB_API_ENDPOINT } from "@/utils/data";
import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

function useGetSingleJob(jobId) {
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!jobId) return;

    const fetchSingleJob = async () => {
      try {
        setLoading(true);
        setError(null);

        // Clear old job data
        dispatch(setSingleJob(null));

        const url = `${JOB_API_ENDPOINT}/get/${jobId}`;

        console.log("Calling API:", url);

        const res = await axios.get(url, {
          withCredentials: true,
        });

        console.log("SINGLE JOB RESPONSE:", res.data);

        if (res.data.status) {
          console.log("JOB DATA:", res.data.job);

          dispatch(setSingleJob(res.data.job));
        }
      } catch (error) {
        console.log("GET SINGLE JOB ERROR:", error);
        console.log("ERROR RESPONSE:", error.response?.data);

        setError(
          error.response?.data?.message ||
            "Failed to load job details"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchSingleJob();
  }, [jobId, dispatch]);

  return {
    loading,
    error,
  };
}

export default useGetSingleJob;