import React from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Clock, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { getAvailableTime } from "@/services/calendarService";
import useEntityList from "@/hooks/useEntityList";

const fullTimeSlots = [
  { value: "09:00", label: "9:00 AM" },
  { value: "10:00", label: "10:00 AM" },
  { value: "11:00", label: "11:00 AM" },
  { value: "13:00", label: "1:00 PM" },
  { value: "14:00", label: "2:00 PM" },
  { value: "15:00", label: "3:00 PM" },
  { value: "16:00", label: "4:00 PM" },
  { value: "17:00", label: "5:00 PM" },
];

const saturdayTimeSlots = [
  { value: "09:00", label: "9:00 AM" },
  { value: "10:00", label: "10:00 AM" },
  { value: "11:00", label: "11:00 AM" },
  { value: "13:00", label: "1:00 PM" },
  { value: "14:00", label: "2:00 PM" },
  { value: "15:30", label: "3:30 PM" },
  { value: "16:30", label: "4:30 PM" },
];

const sundayTimeSlots = [
  { value: "09:00", label: "9:00 AM" },
  { value: "10:00", label: "10:00 AM" },
  { value: "11:00", label: "11:00 AM" },
];

const DateTimePicker = ({ control }) => {
  const selectedDate = control._formValues.date;

  const { data: slotList = [], isLoading } = useEntityList(
    "slotList",
    getAvailableTime
  );

  let timeSlotsToRender = fullTimeSlots;
  const dayOfWeek = selectedDate ? new Date(selectedDate).getDay() : null;

  if (dayOfWeek === 6) {
    timeSlotsToRender = saturdayTimeSlots;
  } else if (dayOfWeek === 0) {
    timeSlotsToRender = sundayTimeSlots;
  }

  return (
    <div className="space-y-8">
      <FormField
        control={control}
        name="date"
        render={({ field }) => (
          <FormItem className="flex flex-col">
            <FormLabel className="text-lg font-semibold">Chọn ngày</FormLabel>
            <Popover>
              <PopoverTrigger asChild>
                <FormControl>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-full pl-3 text-left font-normal",
                      !field.value && "text-muted-foreground"
                    )}
                  >
                    {field.value ? (
                      format(field.value, "dd/MM/yyyy")
                    ) : (
                      <span>Chọn ngày</span>
                    )}
                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                  </Button>
                </FormControl>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={field.value}
                  onSelect={field.onChange}
                  disabled={(date) => {
                    const today = new Date();
                    today.setHours(0, 0, 0, 0);
                    return date < today;
                  }}
                  initialFocus
                  className={cn("p-3 pointer-events-auto")}
                />
              </PopoverContent>
            </Popover>
          </FormItem>
        )}
      />

      <FormField
        control={control}
        name="time"
        render={({ field }) => (
          <FormItem className="space-y-3">
            <FormLabel className="text-lg font-semibold">Chọn giờ</FormLabel>
            <FormControl>
              <RadioGroup
                onValueChange={field.onChange}
                value={field.value}
                className="grid grid-cols-2 md:grid-cols-4 gap-3"
              >
                {timeSlotsToRender.map((slot) => {
                  const isSelected = field.value === slot.value;
                  return (
                    <div key={slot.value} className="group">
                      <RadioGroupItem
                        value={slot.value}
                        id={`time-${slot.value}`}
                        className="peer hidden"
                      />
                      <Label
                        htmlFor={`time-${slot.value}`}
                        className={`relative flex items-center justify-center gap-2 rounded-md border-2 p-4 cursor-pointer
                          transition-all duration-300 ease-in-out
                          ${
                            isSelected
                              ? "border-techmate-purple bg-techmate-purple/10 shadow-lg scale-[1.02]"
                              : "border-muted hover:border-techmate-purple hover:bg-techmate-purple/5 hover:shadow-md hover:scale-[1.01]"
                          }`}
                      >
                        <span
                          className={`absolute top-1 right-1 transition-all duration-300 ${
                            isSelected
                              ? "opacity-100 scale-100"
                              : "opacity-0 scale-0"
                          }`}
                        >
                          <CheckCircle2 className="h-4 w-4 text-techmate-purple" />
                        </span>
                        <Clock
                          className={`h-5 w-5 ${
                            isSelected
                              ? "text-techmate-purple"
                              : "text-gray-500"
                          }`}
                        />
                        <span
                          className={`font-medium ${
                            isSelected ? "text-techmate-purple" : ""
                          }`}
                        >
                          {slot.label}
                        </span>
                      </Label>
                    </div>
                  );
                })}
              </RadioGroup>
            </FormControl>

            {/* Cảnh báo nếu chọn Chủ nhật */}
            {dayOfWeek === 0 && (
              <p className="text-sm text-yellow-600 mt-2">
                Lưu ý: Đơn đặt lịch ngày Chủ nhật sẽ được xử lý vào Thứ 2 kế
                tiếp.
              </p>
            )}
          </FormItem>
        )}
      />
    </div>
  );
};

export default DateTimePicker;
