import { Button } from "../ui/button";
import { Bookmark } from "lucide-react";
import { Avatar, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import JobCard from "../reUseComponent/JobCard";

const Job = () => {
  return (
   <div>
    <JobCard  showActions={true}/>
   </div>
  );
};

export default Job;