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

const skills = [
  "JavaScript",
  "React",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Tailwind CSS",
];


const Profile = () => {

  const [open,setOpen] = useState(false)
  const isResume = true;

  return (
    <section className="mx-auto my-8 max-w-7xl px-4">
      {/* Profile Information */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">

        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <Avatar className="h-24 w-24 shrink-0">
            <AvatarImage
              src="https://github.com/shadcn.png"
              alt="Profile"
            />
          </Avatar>

          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900">
              Full Name
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-600 md:text-base">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Repellat enim quasi ipsa voluptatem quis maiores.
              Blanditiis deserunt doloribus tempore voluptatem?
            </p>
          </div>

          <Button onClick={() => setOpen(true)} variant="outline" size="icon" className="shrink-0">
            <Pen className="h-4 w-4" />
          </Button>
        </div>

        {/* Contact */}
        <section className="mt-8 border-t pt-6">
          <h2 className="mb-4 text-lg font-semibold">
            Contact Information
          </h2>

          <div className="flex flex-col gap-4 sm:flex-row sm:gap-8">
            <p className="flex items-center gap-3 text-sm text-gray-600 md:text-base">
              <Mail className="h-5 w-5 text-[#6A38C2]" />
              proshantosaha@gmail.com
            </p>

            <p className="flex items-center gap-3 text-sm text-gray-600 md:text-base">
              <Contact2 className="h-5 w-5 text-[#6A38C2]" />
              01751040462
            </p>
          </div>
        </section>

        {/* Skills */}
        <section className="mt-8">
          <h2 className="mb-4 text-lg font-semibold">Skills</h2>

          {skills.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Badge
                  key={skill}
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
          <h2 className="mb-4 text-lg font-semibold">Resume</h2>

          {isResume ? (
            <div className="flex flex-col gap-4 rounded-lg border border-gray-200 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <span className="rounded-md bg-red-50 p-2">
                  <FileText className="h-5 w-5 text-red-500" />
                </span>

                <div>
                  <p className="font-medium text-gray-800">
                    resume.pdf
                  </p>

                  <p className="text-sm text-gray-500">
                    Your uploaded resume
                  </p>
                </div>
              </div>

              <a
                href="http://resume.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#6A38C2] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#5a2fa8]"
              >
                <Download className="h-4 w-4" />
                View Resume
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
      <AppliedJob/>

      <EditProfilleModal open={open} setOpen={setOpen} />
   
    </section>
  );
};

export default Profile;