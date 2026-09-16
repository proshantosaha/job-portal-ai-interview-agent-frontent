import React, { useEffect, useState } from "react";
import {
  Table,
  TableCaption,
  TableHead,
  TableHeader,
  TableRow,
  TableBody,
  TableCell,
} from "../ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { Edit2, MoreHorizontal } from "lucide-react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const CompanyTable = () => {
  const { companies, searchCompanyByText } = useSelector(
    (store) => store.company,
  );
  console.log(companies);

  const [filterCompany, setFilterCompany] = useState(companies);

  const navigate = useNavigate();


useEffect(() => {
  const filteredCompany = companies.filter((company) => {
    if (!searchCompanyByText) {
      return true;
    }

    return company?.name
      ?.toLowerCase()
      .includes(searchCompanyByText.toLowerCase());
  });

  setFilterCompany(filteredCompany);
}, [companies, searchCompanyByText]);


  return (
    <div>
      <h1 className="mb-4 text-xl font-semibold">Company Table</h1>

      <Table>
        <TableCaption>Company List</TableCaption>

        <TableHeader>
          <TableRow>
            <TableHead>Logo</TableHead>
            <TableHead>Company Name</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {filterCompany?.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={4}
                className="h-24 text-center text-muted-foreground"
              >
                No company added yet.
              </TableCell>
            </TableRow>
          ) : (
            filterCompany?.map((company) => (
              <TableRow key={company._id}>
                <TableCell>
                  <Avatar>
                    <AvatarImage src={company.logo || ""} alt={company.name} />
                    <AvatarFallback>
                      {company.name?.charAt(0)?.toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                </TableCell>

                <TableCell className="font-medium">{company.name}</TableCell>

                <TableCell>
                  {company.createdAt
                    ? new Date(company.createdAt).toLocaleDateString()
                    : "-"}
                </TableCell>

                <TableCell className="text-right">
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal size={20} />
                      </Button>
                    </PopoverTrigger>

                    <PopoverContent className="w-32">
                      <Button
                        variant="ghost"
                        className="w-full justify-start gap-2"
                        onClick={() =>
                          navigate(`/admin/companies/${company._id}`)
                        }
                      >
                        <Edit2 size={16} />
                        Edit
                      </Button>
                    </PopoverContent>
                  </Popover>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default CompanyTable;
