import { setAllJobs } from "@/redux/jobSlice";
import { JOB_API_ENDPOINT } from "@/utils/data";
import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

function useGetAllJobs() {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAllJobs = async () => {
      setLoading(true);
      setError(null);
      try {
        console.log("Calling API:", `${JOB_API_ENDPOINT}/jobs`);

        const res = await axios.get(
          `${JOB_API_ENDPOINT}/jobs`,
          {
            withCredentials: true,
          }
        );

        console.log("JOB API RESPONSE:", res.data);

        if (res.data.success) {
          dispatch(setAllJobs(res.data.jobs));
          console.log("Jobs dispatched:", res.data.jobs);
        }
      } catch (error) {
        console.log("GET JOB ERROR:", error);
        console.log("ERROR RESPONSE:", error.response?.data);
      } finally {
        setLoading(false);
      }
    };

    fetchAllJobs();
  }, [dispatch]);
  return { loading, error };
}

export default useGetAllJobs;