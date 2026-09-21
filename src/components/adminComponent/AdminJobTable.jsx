import React, { useEffect, useState } from "react";
import { Eye, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Button } from "../ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
const AdminJobTable = () => {
  const navigate = useNavigate()
  const { allAdminJobs = [], searchJobByText = "" } = useSelector(
    (store) => store.job,
  );
  const [filterJobs, setFilterJobs] = useState([]);
  useEffect(() => {
    const searchText = searchJobByText.trim().toLowerCase();
    const filteredJobs = allAdminJobs.filter((job) => {
      if (!searchText) {
        return true;
      }
      const title = job?.title?.toLowerCase() || "";
      const companyName = job?.company?.name?.toLowerCase() || "";
      return title.includes(searchText) || companyName.includes(searchText);
    });
    setFilterJobs(filteredJobs);
  }, [allAdminJobs, searchJobByText]);
  return (
    <div className="overflow-hidden rounded-lg border bg-background">
      
      <div className="overflow-x-auto">
        
        <Table>
          
          <TableCaption> Your recent posted jobs </TableCaption>
          <TableHeader>
            
            <TableRow>
              
              <TableHead>Job Title</TableHead> <TableHead>Company</TableHead>
              <TableHead>Location</TableHead> <TableHead>Job Type</TableHead>
              <TableHead>Salary</TableHead> <TableHead>Date</TableHead>
              <TableHead className="text-right"> Actions </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            
            {filterJobs.length === 0 ? (
              <TableRow>
                
                <TableCell
                  colSpan={7}
                  className="h-32 text-center text-muted-foreground"
                >
                  
                  No jobs found.
                </TableCell>
              </TableRow>
            ) : (
              filterJobs.map((job) => (
                <TableRow key={job._id}>
                  
                  <TableCell className="font-medium">
                  
                    {job.title || "N/A"}
                  </TableCell>
                  <TableCell> {job.company?.name || "N/A"} </TableCell>
                  <TableCell> {job.location || "N/A"} </TableCell>
                  <TableCell> {job.jobType || "N/A"} </TableCell>
                  <TableCell>
                  
                    {job.salary ? `$${job.salary}` : "N/A"}
                  </TableCell>
                  <TableCell>
                  
                    {job.createdAt
                      ? new Date(job.createdAt).toLocaleDateString()
                      : "N/A"}
                  </TableCell>
                  <TableCell className="text-right">
                  
                    <Popover>
                    
                      <PopoverTrigger asChild>
                      
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                        
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent align="end" className="w-36 p-1">
                      
                        <Button
                          variant="ghost"
                          className="w-full justify-start"
                        >
                        
                          <Pencil className="mr-2 h-4 w-4" /> Edit
                        </Button>
                        <hr/>
                        <Button
                          variant="ghost"
                          className="w-full justify-start "
                          onClick={()=>navigate(`/admin/jobs/${job._id}/applicants`)}
                        >
                        
                          <Eye className="mr-2 h-4 w-4" /> Applicants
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
    </div>
  );
};
export default AdminJobTable;
