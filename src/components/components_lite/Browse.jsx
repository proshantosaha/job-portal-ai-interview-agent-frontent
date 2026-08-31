import { useSelector } from "react-redux";
import JobCard from "../reUseComponent/JobCard";

// const randomJobs = Array.from({ length: 10 }, (_, index) => index + 1);

const Browse = () => {
      const { allJobs } = useSelector((store) => store.job);

  return (
    <div className="mx-auto mt-5 max-w-7xl px-2">

      <main className="grid grid-cols-1 gap-6 my-10 sm:grid-cols-2 lg:grid-cols-3">
      {allJobs?.slice(0,6).map((job) => (
        <JobCard key={job._id} job={job}  showActions={true} />

        ))}
      </main>
    </div>
  );
};

export default Browse;