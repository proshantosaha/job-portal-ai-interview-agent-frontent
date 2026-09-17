import { setAllAdminJobs, setAllJobs } from "@/redux/jobSlice";
import { JOB_API_ENDPOINT } from "@/utils/data";
import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

function useGetAllAdminJobs() {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAllAdminJobs = async () => {
      setLoading(true);
      setError(null);
      try {
        console.log("Calling API:", `${JOB_API_ENDPOINT}/getAdminJobs`);

        const res = await axios.get(
          `${JOB_API_ENDPOINT}/jobs`,
          {
            withCredentials: true,
          }
        );

        console.log("JOB API RESPONSE:", res.data);

        if (res.data.success) {
          dispatch(setAllAdminJobs(res.data.jobs));
          console.log("Jobs dispatched:", res.data.jobs);
        }
      } catch (error) {
        console.log("GET JOB ERROR:", error);
        console.log("ERROR RESPONSE:", error.response?.data);
      } finally {
        setLoading(false);
      }
    };

    fetchAllAdminJobs();
  }, [dispatch]);
  return { loading, error };
}

export default useGetAllAdminJobs;