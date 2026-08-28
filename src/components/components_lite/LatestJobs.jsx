import JobCard from "../reUseComponent/JobCard";

const randomJobs = Array.from({ length: 10 }, (_, index) => index + 1);

const LatestJobs = () => {
  return (
    <section className="max-w-7xl mx-auto my-20 px-4">
      <h2 className="text-center text-3xl font-bold sm:text-4xl">
        <span className="text-[#FF6B00]">Latest</span> Jobs
      </h2>

      <div className="grid grid-cols-1 gap-6 my-10 sm:grid-cols-2 lg:grid-cols-3">
        {randomJobs.slice(0,6).map((job) => (
          <JobCard key={job} />
        ))}
      </div>
    </section>
  );
};

export default LatestJobs;