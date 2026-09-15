import { COMPANY_API_ENDPOINT } from "@/utils/data";
import axios from "axios";
import { setCompanies } from "@/redux/companySlice";
import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";

const useGetAllCompanies = () => {
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAllCompanies = async () => {
      setLoading(true);
      setError(null);

      try {
        // console.log(
        //   "Calling API:",
        //   `${COMPANY_API_ENDPOINT}/get`
        // );

        const res = await axios.get(
          `${COMPANY_API_ENDPOINT}/get`,
          {
            withCredentials: true,
          }
        );

        console.log("COMPANY API RESPONSE:", res.data);

        if (res.data.success) {
          dispatch(setCompanies(res.data.companies));

          console.log(
            "Companies dispatched:",
            res.data.companies
          );
        }
      } catch (error) {
        console.error("GET COMPANY ERROR:", error);

        console.error(
          "ERROR RESPONSE:",
          error.response?.data
        );

        setError(
          error.response?.data?.message ||
            "Failed to fetch companies"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAllCompanies();
  }, [dispatch]);

  return {
    loading,
    error,
  };
};

export default useGetAllCompanies;
