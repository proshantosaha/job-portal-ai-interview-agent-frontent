import React from "react";
import {
  Table,
  TableCaption,
  TableHead,
  TableHeader,
  TableRow,
  TableBody,
  TableCell,
} from "../ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../ui/popover";
import { Button } from "../ui/button";
import { Edit2, MoreHorizontal } from "lucide-react";

const CompanyTable = () => {
  return (
    <div>
      <h1 className="mb-4 text-xl font-semibold">
        Company Table
      </h1>

      <Table>
        <TableCaption>Company List</TableCaption>

        <TableHeader>
          <TableRow>
            <TableHead>Logo</TableHead>
            <TableHead>Company Name</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {/* Google */}
          <TableRow>
            <TableCell>
              <Avatar>
                <AvatarImage src="/placeholder-user.jpg" />
                <AvatarFallback>GC</AvatarFallback>
              </Avatar>
            </TableCell>

            <TableCell className="font-medium">
              Google
            </TableCell>

            <TableCell>
              12/08/2026
            </TableCell>

            <TableCell className="text-right">
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                  >
                    <MoreHorizontal size={20} />
                  </Button>
                </PopoverTrigger>

                <PopoverContent className="w-32">
                  <Button
                    variant="ghost"
                    className="w-full justify-start gap-2"
                  >
                    <Edit2 size={16} />
                    Edit
                  </Button>
                </PopoverContent>
              </Popover>
            </TableCell>
          </TableRow>

          {/* Microsoft */}
          <TableRow>
            <TableCell>
              <Avatar>
                <AvatarImage src="/placeholder-user.jpg" />
                <AvatarFallback>MS</AvatarFallback>
              </Avatar>
            </TableCell>

            <TableCell className="font-medium">
              Microsoft
            </TableCell>

            <TableCell>
              15/08/2026
            </TableCell>

            <TableCell className="text-right">
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                  >
                    <MoreHorizontal size={20} />
                  </Button>
                </PopoverTrigger>

                <PopoverContent className="w-32">
                  <Button
                    variant="ghost"
                    className="w-full justify-start gap-2"
                  >
                    <Edit2 size={16} />
                    Edit
                  </Button>
                </PopoverContent>
              </Popover>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  );
};

export default CompanyTable;