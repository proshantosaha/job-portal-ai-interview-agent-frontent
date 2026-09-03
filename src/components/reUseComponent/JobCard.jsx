
import { useNavigate } from "react-router-dom";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { useState } from "react";
import { Bookmark, BookMarked } from "lucide-react";
import { Avatar, AvatarImage } from "../ui/avatar";

const JobCard = ({ job, showActions = true }) => {
  const navigate = useNavigate();


  const {company,title,description,position,salary,location,jobType,_id,createdAt}= job


  const [isBookmarked, setIsBookmarked] = useState(false)

const daysAgo = (dateString) => {

  const createdAt = new Date(dateString);

  if (isNaN(createdAt.getTime())) {
    return "Recently";
  }

  const currentTime = new Date();

  const timeDiff = currentTime.getTime() - createdAt.getTime();

  const diffDays = Math.floor(
    timeDiff / (1000 * 60 * 60 * 24)
  );

  if (diffDays === 0) {
    return "Today";
  }

  if (diffDays === 1) {
    return "Yesterday";
  }

  return `${diffDays} days ago`;
};;

  return (
    <article className="flex h-full flex-col rounded-xl border border-gray-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-gray-300 hover:shadow-lg">

     <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600 ">{daysAgo(createdAt) === 0 ? "Today" : daysAgo(createdAt)} day ago</p>
          <Button  variant="ghost"
          size="icon"
          onClick={() => setIsBookmarked((prev) => !prev)}>
              {isBookmarked ? (
            <BookMarked className="h-5 w-5" />
          ) : (
            <Bookmark className="h-5 w-5" />
          )}
          </Button>

     </div>

      {/* Company */}
      <div className="flex items-center  gap-3">
         <Button className="p-6 shrink-0" variant="outline" size="icon">
          <Avatar>
            <AvatarImage src={company?.logo} />
          </Avatar>
        </Button>
        
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            {company?.name}
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            {company?.location}
          </p>
        </div>

      </div>

      {/* Job Details */}
      <div className="mt-5">
        <h2 className="text-xl font-bold text-gray-900">
          {title}
        </h2>

        <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-600">
          {description}
        </p>
      </div>

      {/* Job Information */}
      <div className="mt-4 flex flex-wrap gap-2">
        <Badge
          variant="ghost"
          className="bg-blue-50 font-semibold text-blue-600"
        >
          {position} Position
        </Badge>

        <Badge
          variant="ghost"
          className="bg-orange-50 font-semibold text-[#FF6B00]"
        >
          ${salary}
        </Badge>

        <Badge
          variant="ghost"
          className="bg-red-50 font-semibold text-red-500"
        >
          {location}
        </Badge>
        <Badge
          variant="ghost"
          className="bg-red-50 font-semibold text-gray-500"
        >
          {jobType}
        </Badge>
      </div>

      {/* Actions */}
      {showActions && (
        <div className="mt-auto flex items-center gap-3 pt-6">
          <Button
            onClick={()=> navigate(`/description/${_id}`)}
            className="flex-1 bg-[#FF6B00] font-semibold text-white hover:bg-[#e66000]"
          >
            Details
          </Button>

          <Button
            variant="outline"
            className="flex-1 border-[#6A38C2] font-semibold text-[#6A38C2] hover:bg-[#6A38C2] hover:text-white"
          >
            Save
          </Button>
        </div>
      )}
    </article>
  );
};

export default JobCard;
