import Navbar from "./Navbar";
import Job from "./Job";
import JobCard from "../reUseComponent/JobCard";


const Browse = () => {
  return (
    <div>

      <main className="mx-auto my-10 max-w-7xl px-4">
       <JobCard  showActions={true}/>
      </main>
    </div>
  );
};

export default Browse;