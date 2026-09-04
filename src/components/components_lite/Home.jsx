import Header from './Header'
import Categories from './Categories'
import LatestJobs from './LatestJobs'
import { useSelector } from 'react-redux';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {


  const navigate = useNavigate();

  const { user } = useSelector((store) => store.auth);

  useEffect(() => {
    if (user?.role === "recruiter") {
      navigate("/admin/companies"); // Redirect to the recruiter dashboard
      // Do something
    } 
  },[user, navigate]);

  return (
    <div>
    <Header/>
    <Categories/>
    <LatestJobs/>
    </div>
   
   
  )
}

export default Home