import {
  Contact2,
  Download,
  FileText,
  Mail,
  Pen,
} from "lucide-react";
import { Avatar, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import AppliedJob from "./AppliedJob";
import { useState } from "react";
import EditProfilleModal from "./EditProfilleModal";
import { useSelector } from "react-redux";

const Profile = () => {
  const [open, setOpen] = useState(false);

  const { user } = useSelector((store) => store.auth);

  if (!user) {
    return (
      <section className="flex min-h-[400px] items-center justify-center">
        <p className="text-gray-500">Loading profile...</p>
      </section>
    );
  }

  const isResume = !!user?.profile?.resume;
  const skills = user?.profile?.skills || [];

  console.log("User:", user);
  console.log("Skills:", skills);

  return (
    <section className="mx-auto my-8 max-w-7xl px-4">
      {/* Profile Information */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">

        {/* Profile Header */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <Avatar className="cursor-pointer">
                  <AvatarImage
                    src={
                      user?.profile?.profilePhoto ||
                      "https://github.com/shadcn.png"
                    }
                    alt={user?.fullName || "Profile"}
                  />
                </Avatar>

          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900">
              {user.fullName || "User"}
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-600 md:text-base">
              {user.profile?.bio || "No bio added yet."}
            </p>
          </div>

          <Button
            onClick={() => setOpen(true)}
            variant="outline"
            size="icon"
            className="shrink-0"
          >
            <Pen className="h-4 w-4" />
          </Button>
        </div>

        {/* Contact Information */}
        <section className="mt-8 border-t pt-6">
          <h2 className="mb-4 text-lg font-semibold">
            Contact Information
          </h2>

          <div className="flex flex-col gap-4 sm:flex-row sm:gap-8">

            {/* Email */}
            <p className="flex items-center gap-3 text-sm text-gray-600 md:text-base">
              <Mail className="h-5 w-5 text-[#6A38C2]" />

              {user.email ? (
                <a
                  href={`mailto:${user.email}`}
                  className="hover:text-[#6A38C2]"
                >
                  {user.email}
                </a>
              ) : (
                "No email added"
              )}
            </p>

            {/* Phone */}
            <p className="flex items-center gap-3 text-sm text-gray-600 md:text-base">
              <Contact2 className="h-5 w-5 text-[#6A38C2]" />

              {user.phoneNumber ? (
                <a
                  href={`tel:${user.phoneNumber}`}
                  className="hover:text-[#6A38C2]"
                >
                  {user.phoneNumber}
                </a>
              ) : (
                "No phone number added"
              )}
            </p>
          </div>
        </section>

        {/* Skills */}
        <section className="mt-8">
          <h2 className="mb-4 text-lg font-semibold">
            Skills
          </h2>

          {skills.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <Badge
                  key={`${skill}-${index}`}
                  variant="secondary"
                  className="px-3 py-1"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500">
              No skills added yet.
            </p>
          )}
        </section>

        {/* Resume */}
        <section className="mt-8 border-t pt-6">
          <h2 className="mb-4 text-lg font-semibold">
            Resume
          </h2>

          {isResume ? (
            <div className="flex flex-col gap-4 rounded-lg border border-gray-200 p-4 sm:flex-row sm:items-center sm:justify-between">

              <div className="flex items-center gap-3">
                <span className="rounded-md bg-red-50 p-2">
                  <FileText className="h-5 w-5 text-red-500" />
                </span>

                <div>
                  <p className="font-medium text-gray-800">
                    My Resume
                  </p>

                  <p className="text-sm text-gray-500">
                    Your uploaded resume
                  </p>
                </div>
              </div>

              <a
              target="_blank"
              rel="noopener noreferrer"
              href={user.profile.resume}
              className="text-blue-500 w-full hover:underline cursor-pointer"
            >
            download
            </a>
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-gray-300 p-6 text-center">
              <FileText className="mx-auto h-8 w-8 text-gray-400" />

              <p className="mt-3 text-sm text-gray-500">
                No resume uploaded yet.
              </p>
            </div>
          )}
        </section>
      </div>

      {/* Applied Jobs */}
      <AppliedJob />

      {/* Edit Profile Modal */}
      <EditProfilleModal
        open={open}
        setOpen={setOpen}
      />
    </section>
  );
};

export default Profile;

