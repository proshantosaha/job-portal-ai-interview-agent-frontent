import Navbar from "./Navbar";
import FilterCard from "./FilterCard";
import Job from "./Job";
import { useSelector } from "react-redux";
import JobCard from "../reUseComponent/JobCard";

// const jobsArray = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const Jobs = () => {
    const { allJobs } = useSelector((store) => store.job);
    

  return (
    <div>

      <main className="mx-auto mt-5 max-w-7xl px-2">
        <div className="flex flex-col gap-5 lg:flex-row">
          
          <aside className="w-full lg:w-1/5">
            <FilterCard />
          </aside>

          {allJobs.length === 0 ? (

            <div className="flex flex-1 items-center justify-center">
              <span className="text-gray-500">
                Jobs not found
              </span>
            </div>
          ) : (
            <div className="h-[88vh] flex-1 overflow-y-auto pb-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {allJobs?.map((job) => (
                  <JobCard key={job._id} job={job}  showActions={true} />
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Jobs;