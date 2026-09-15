import React from 'react'
import { COMPANY_API_ENDPOINT} from "@/utils/data";
import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { setSingleCompany } from '@/redux/companySlice';

const useGetCompanyById = (companyId) => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAllJobs = async () => {
      setLoading(true);
      setError(null);
      try {
        console.log("Calling API:", `${COMPANY_API_ENDPOINT}/get/${companyId}`);

        const res = await axios.get(
          `${COMPANY_API_ENDPOINT}/get/${companyId}`,
          {
            withCredentials: true,
          }
        );

        console.log("COMPANY API RESPONSE:", res.data);

        if (res.data.success) {
          dispatch(setSingleCompany(res.data.company));
          console.log("Company dispatched:", res.data.company);
        }
      } catch (error) {
        console.log("GET COMPANY ERROR:", error);
        console.log("ERROR RESPONSE:", error.response?.data);
      } finally {
        setLoading(false);
      }
    };

    fetchAllJobs();
  }, [companyId, dispatch]);
  return { loading, error };
}

export default useGetCompanyById