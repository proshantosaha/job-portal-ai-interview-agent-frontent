import React from "react";
import { MoreHorizontal } from "lucide-react";

import { Button } from "../ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";

const shortlistingStatus = ["Accepted", "Rejected", "Pending"];

const ApplicantsTable = ({ applicants = [] }) => {
  return (
    <div className="overflow-hidden rounded-lg border bg-background shadow-sm">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Fullname</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Contact</TableHead>
            <TableHead>Applied On</TableHead>
            <TableHead>Resume</TableHead>
            <TableHead>Job Title</TableHead>
            <TableHead>Company</TableHead>
            <TableHead className="text-right">
              Action
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {applicants?.length > 0 ? (
            applicants.map((applicant) => (
              <TableRow key={applicant.id || applicant._id}>

                {/* Fullname */}
                <TableCell>
                  <p className="font-medium">
                    {applicant?.name}
                  </p>
                </TableCell>

                {/* Email */}
                <TableCell>
                  <p className="text-sm text-muted-foreground">
                    {applicant.email}
                  </p>
                </TableCell>

                {/* Contact */}
                <TableCell>
                  <p className="text-sm text-muted-foreground">
                    {applicant.phone || "N/A"}
                  </p>
                </TableCell>

                {/* Applied On */}
                <TableCell>
                  <p className="text-sm">
                    {applicant.appliedDate}
                  </p>
                </TableCell>

                {/* Resume */}
                <TableCell>
                  {applicant.resume ? (
                    <Button
                      variant="link"
                      className="h-auto p-0 text-blue-600"
                      asChild
                    >
                      <a
                        href={applicant.resume}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View Resume
                      </a>
                    </Button>
                  ) : (
                    <span className="text-sm text-muted-foreground">
                      Not Available
                    </span>
                  )}
                </TableCell>

                {/* Job Title */}
                <TableCell>
                  <p className="font-medium">
                    {applicant.job || "N/A"}
                  </p>
                </TableCell>

                {/* Company */}
                <TableCell>
                  <p className="text-sm">
                    {applicant.company || "N/A"}
                  </p>
                </TableCell>

                {/* Action */}
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        size="icon"
                      >
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent align="end">
                      {shortlistingStatus.map((status) => (
                        <DropdownMenuItem
                          key={status}
                          className="cursor-pointer"
                          type="radio"
                        >
                          {status}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>

              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={8}
                className="h-32 text-center text-muted-foreground"
              >
                No applicants found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default ApplicantsTable;