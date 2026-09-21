import App from "@/App";
import Companies from "@/components/adminComponent/Companies";
import CompaniesCreate from "@/components/adminComponent/CompaniesCreate";
import CompanySetup from "@/components/adminComponent/CompanySetup";
import AdminJobs from "@/components/adminComponent/AdminJobs";
import Login from "@/components/authebtucation/Login";
import Registration from "@/components/authebtucation/Registration";
import Browse from "@/components/components_lite/Browse";
import Description from "@/components/components_lite/Description";
import Home from "@/components/components_lite/Home";
import Jobs from "@/components/components_lite/Jobs";
import PrivacyPolicy from "@/components/components_lite/Privecypolicy";
import Profile from "@/components/components_lite/Profile";
import TermsConditions from "@/components/components_lite/TermsConditions";
import React from "react";
import { createBrowserRouter } from "react-router-dom";
import PostJob from "@/components/adminComponent/PostJob";
import Applicants from "@/components/adminComponent/Applicants";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Registration />,
      },
      {
        path: "/description/:id",
        element: <Description />,
      },

      {
        path: "/privacypolicy",
        element: <PrivacyPolicy />,
      },
      {
        path: "/termsconditions",
        element: <TermsConditions />,
      },

      {
        path: "/jobs",
        element: <Jobs />,
      },
      {
        path: "/browse",
        element: <Browse />,
      },
      {
        path: "/profile",
        element: <Profile />,
      },

      {path:"/admin/companies",
        element: <Companies />

      },
      {path:"/admin/companies/create",
        element: <CompaniesCreate />

      },
      {path:"/admin/companies/:id",
        element: <CompanySetup />

      },
      {path:"/admin/jobs",
        element: <AdminJobs />
      },
      {path:"/admin/jobs/create",
        element: <PostJob />
      },
      {path:"/admin/jobs/:id/applicants",
        element: <Applicants />
      },


    ],
  },
]);

export default router;
