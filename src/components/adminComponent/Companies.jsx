import { Button } from "../ui/button";
import { Input } from "../ui/input";
import CompanyTable from "./CompanyTable";
import { useNavigate } from "react-router-dom";
import useGetAllCompanies from "../hooks/useGetAllCompanies.jsx"

const Companies = () => {

  const navigate = useNavigate();
  useGetAllCompanies()
  return (
    <div className="mx-auto my-20 max-w-7xl px-4">
      <div className="mb-6 flex items-center justify-between gap-4">
        <Input
          className="max-w-sm"
          placeholder="Search companies..."

        />

        <Button className="px-6" onClick={() => {
          navigate("/admin/companies/create");
        }}>
          Add New Company
        </Button>
      </div>

      <CompanyTable />
    </div>
  );
};

export default Companies;