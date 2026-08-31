import { setAllJobs } from "@/redux/jobSlice";
import { JOB_API_ENDPOINT } from "@/utils/data";
import axios from "axios";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

function useGetAllJobs() {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchAllJobs = async () => {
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
      }
    };

    fetchAllJobs();
  }, [dispatch]);
}

export default useGetAllJobs;