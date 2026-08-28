import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Badge } from "../ui/badge";

const applyData = [
  {
    id: 1,
    date: "28 Aug, 2026",
    title: "Frontend Developer",
    company: "Google",
    status: "Pending",
  },
  {
    id: 2,
    date: "25 Aug, 2026",
    title: "Backend Developer",
    company: "Microsoft",
    status: "Accepted",
  },
  {
    id: 3,
    date: "20 Aug, 2026",
    title: "Full Stack Developer",
    company: "Meta",
    status: "Rejected",
  },
];

const statusStyles = {
  Pending: "bg-yellow-100 text-yellow-700 hover:bg-yellow-100",
  Accepted: "bg-green-100 text-green-700 hover:bg-green-100",
  Rejected: "bg-red-100 text-red-700 hover:bg-red-100",
};

const AppliedJob = () => {
  return (
    <section className="mt-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
      <h2 className="text-xl font-bold">
        Applied Jobs
      </h2>

      <Table>
        <TableCaption>
          Recent job applications
        </TableCaption>

        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Job Title</TableHead>
            <TableHead>Company</TableHead>
            <TableHead className="text-right">
              Status
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {applyData.map((item) => (
            <TableRow key={item.id}>
              <TableCell>{item.date}</TableCell>

              <TableCell className="font-medium">
                {item.title}
              </TableCell>

              <TableCell>{item.company}</TableCell>

              <TableCell className="text-right">
                <Badge
                  className={statusStyles[item.status]}
                >
                  {item.status}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </section>
  );
};

export default AppliedJob;