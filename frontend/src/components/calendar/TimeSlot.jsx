import React from "react";
import { TableCell, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const TimeSlot = ({
  timeSlot,
  task,
  content,
  customer = "",
  device = "",
  status = "",
  isEven,
}) => {
  return (
    <TableRow
      className={isEven ? "bg-schedule-row-even" : "bg-schedule-row-odd"}
    >
      <TableCell className="py-3 px-4 text-schedule-time font-medium border-r border-schedule-border">
        {timeSlot}
      </TableCell>
      <TableCell className="py-3 px-4 text-schedule-task font-medium border-r border-schedule-border">
        {task}
      </TableCell>
      <TableCell className="py-3 px-4 border-r border-schedule-border">
        {customer}
      </TableCell>
      <TableCell className="py-3 px-4 border-r border-schedule-border">
        {device}
      </TableCell>
      <TableCell className="py-3 px-4 text-center">
        {status && (
          <Badge
            variant="outline"
            className={`px-3 py-1 rounded-full ${
              status === "Đã xác nhận"
                ? "bg-blue-100 text-blue-600 border-blue-200"
                : "bg-gray-100 text-gray-600 border-gray-200"
            }`}
          >
            {status}
          </Badge>
        )}
      </TableCell>
    </TableRow>
  );
};

export default TimeSlot;
