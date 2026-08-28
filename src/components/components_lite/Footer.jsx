import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";
import PrivacyPolicy from "./Privecypolicy";

const Footer = () => {
  return (
    <footer className="mt-20 border-t bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo & Description */}
          <div>
            <Link to="/">
              <h2 className="text-2xl font-bold">
                Job <span className="text-[#6A38C2]">Portal</span>
              </h2>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-6 text-gray-600">
              Find your dream job and take the next step in your career.
              Explore thousands of opportunities from trusted companies.
            </p>

            <div className="mt-5 flex items-center gap-3">
              <a
                href="#"
                className="rounded-full border p-2 text-gray-600 transition-colors hover:border-[#6A38C2] hover:text-[#6A38C2]"
              >
                <FaFacebookF className="h-4 w-4" />
              </a>

              <a
                href="#"
                className="rounded-full border p-2 text-gray-600 transition-colors hover:border-[#6A38C2] hover:text-[#6A38C2]"
              >
                <FaTwitter className="h-4 w-4" />
              </a>

              <a
                href="#"
                className="rounded-full border p-2 text-gray-600 transition-colors hover:border-[#6A38C2] hover:text-[#6A38C2]"
              >
                <FaInstagram className="h-4 w-4" />
              </a>

              <a
                href="#"
                className="rounded-full border p-2 text-gray-600 transition-colors hover:border-[#6A38C2] hover:text-[#6A38C2]"
              >
                <FaLinkedinIn className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide">
              Quick Links
            </h3>

            <ul className="mt-4 space-y-3 text-sm text-gray-600">
              <li>
                <Link
                  to="/"
                  className="transition-colors hover:text-[#6A38C2]"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/jobs"
                  className="transition-colors hover:text-[#6A38C2]"
                >
                  Find Jobs
                </Link>
              </li>

              <li>
                <Link
                  to="/browse"
                  className="transition-colors hover:text-[#6A38C2]"
                >
                  Browse Jobs
                </Link>
              </li>

              <li>
                <Link
                  to="/about"
                  className="transition-colors hover:text-[#6A38C2]"
                >
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* For Candidates */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide">
              For Candidates
            </h3>

            <ul className="mt-4 space-y-3 text-sm text-gray-600">
              <li>
                <Link
                  to="/jobs"
                  className="transition-colors hover:text-[#6A38C2]"
                >
                  Search Jobs
                </Link>
              </li>

              <li>
                <Link
                  to="/profile"
                  className="transition-colors hover:text-[#6A38C2]"
                >
                  My Profile
                </Link>
              </li>

              <li>
                <Link
                  to="/applications"
                  className="transition-colors hover:text-[#6A38C2]"
                >
                  My Applications
                </Link>
              </li>

              <li>
                <Link
                  to="/saved-jobs"
                  className="transition-colors hover:text-[#6A38C2]"
                >
                  Saved Jobs
                </Link>
              </li>
            </ul>
          </div>

          {/* For Employers */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide">
              For Employers
            </h3>

            <ul className="mt-4 space-y-3 text-sm text-gray-600">
              <li>
                <Link
                  to="/post-job"
                  className="transition-colors hover:text-[#6A38C2]"
                >
                  Post a Job
                </Link>
              </li>

              <li>
                <Link
                  to="/candidates"
                  className="transition-colors hover:text-[#6A38C2]"
                >
                  Find Candidates
                </Link>
              </li>

              <li>
                <Link
                  to="/companies"
                  className="transition-colors hover:text-[#6A38C2]"
                >
                  Companies
                </Link>
              </li>

              <li>
                <Link
                  to="/dashboard"
                  className="transition-colors hover:text-[#6A38C2]"
                >
                  Employer Dashboard
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
       <div className="mt-10 flex flex-col gap-4 border-t pt-6 text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between">
  <p>© 2026 Job Portal. All rights reserved.</p>

  <p className="text-[#FF6B00]">
    Powered by{" "}
    <a
      href="https://github.com/proshantosaha"
      target="_blank"
      rel="noopener noreferrer"
      className="ml-1 hover:underline  text-2xl"
    >
      Proshanto Saha
    </a>
  </p>

  <div className="flex items-center gap-5">
    <Link
      to="/privacypolicy"
      className="transition-colors hover:text-[#6A38C2] text-2xl"
    >
      Privacy Policy
    </Link>

    <Link
      to="/termsconditions"
      className="transition-colors text-[#FF6B00] hover:text-[#6A38C2] hover:underline"
    >
      Terms & Conditions
    </Link>
  </div>
</div>
      </div>
    </footer>
  );
};

export default Footer;