import { useSelector } from "react-redux";
import JobCard from "../reUseComponent/JobCard";

const LatestJobs = () => {
  const { allJobs } = useSelector((store) => store.job);



  console.log(allJobs)

  return (
    <section className="mx-auto my-20 max-w-7xl px-4">
      <h2 className="text-center text-3xl font-bold sm:text-4xl">
        <span className="text-[#FF6B00]">Latest</span> Jobs
      </h2>

      <div className="my-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {allJobs?.length <= 0 ? (
         

            <p className="col-span-full text-center text-gray-500">
            No jobs available.
          </p>
           
          
        ) : (
           allJobs?.slice(0, 6).map((job) => (
           <JobCard key={job._id} job={job} showActions={false}/>))
        )}
      </div>
    </section>
  );
};

export default LatestJobs;