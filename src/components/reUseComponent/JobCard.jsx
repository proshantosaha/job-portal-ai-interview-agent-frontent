import { useNavigate } from "react-router-dom";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";

const JobCard = ({ showActions = false }) => {

  const navigate = useNavigate()

  const jobId= "hhs"
return (
<article className="flex h-full flex-col rounded-md border border-gray-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">

  {/* Company */}
  <div>
    <h3 className="text-lg font-semibold text-gray-900">
      Company Name
    </h3>

    <p className="mt-1 text-sm text-gray-500">
      Bangladesh
    </p>
  </div>

  {/* Job Details */}
  <div className="mt-5">
    <h2 className="text-xl font-bold text-gray-900">
      Job Title
    </h2>

    <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-600">
      Lorem ipsum dolor sit amet consectetur adipisicing elit.
      Dignissimos consequatur est eveniet eos fuga commodi.
    </p>
  </div>

  {/* Job Information */}
  <div className="mt-4 flex  items-center">
    <Badge variant="ghost" className="font-semibold text-blue-500">
      10 Positions
    </Badge>

    <Badge
      variant="ghost"
      className="font-semibold text-[#FF6B00]"
    >
      20 LPA
    </Badge>

    <Badge variant="ghost" className="font-semibold text-red-500">
      Remote
    </Badge>

    <Badge variant="ghost" className="font-semibold">
      Full Time
    </Badge>
  </div>

  {/* Actions - Only Jobs and Browse page */}
  {showActions && (
    <div className="mt-auto  items-center gap-3 pt-5">
      <Button
      onClick={()=>{navigate(`/description/${jobId}`)}}
        className="flex-1 bg-[#FF6B00] font-semibold text-white hover:bg-[#e66000]"
      >
      
        Details
      </Button>

      <Button
        className="flex-1 bg-[#6A38C2] font-semibold text-white hover:bg-[#5a2fa8]"
      >
        Save for later
      </Button>
    </div>
  )}
</article>

);
};

export default JobCard;