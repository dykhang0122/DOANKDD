import React from "react";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const issuesByDeviceType = {
  phone: [
    { value: "broken-screen", label: "Màn hình vỡ/hỏng" },
    { value: "battery", label: "Pin không giữ được điện" },
    { value: "charging", label: "Sự cố sạc pin" },
    { value: "water-damage", label: "Hư hỏng do nước" },
    { value: "slow", label: "Điện thoại chậm" },
    { value: "software", label: "Lỗi phần mềm" },
    { value: "camera", label: "Camera không hoạt động" },
    { value: "other", label: "Vấn đề khác" },
  ],
  laptop: [
    { value: "slow", label: "Máy tính chậm" },
    { value: "windows", label: "Lỗi Windows" },
    { value: "virus", label: "Virus/Phần mềm độc hại" },
    { value: "hardware", label: "Thay thế phần cứng" },
    { value: "battery", label: "Pin hỏng" },
    { value: "screen", label: "Màn hình hỏng" },
    { value: "keyboard", label: "Bàn phím hỏng" },
    { value: "other", label: "Vấn đề khác" },
  ],
  tablet: [
    { value: "broken-screen", label: "Màn hình vỡ/hỏng" },
    { value: "battery", label: "Pin không giữ được điện" },
    { value: "charging", label: "Sự cố sạc pin" },
    { value: "slow", label: "Máy tính bảng chậm" },
    { value: "software", label: "Lỗi phần mềm" },
    { value: "other", label: "Vấn đề khác" },
  ],
  software: [
    { value: "data-recovery", label: "Khôi phục dữ liệu" },
    { value: "os-install", label: "Cài đặt hệ điều hành" },
    { value: "virus-removal", label: "Loại bỏ virus" },
    { value: "software-install", label: "Cài đặt phần mềm" },
    { value: "backup", label: "Sao lưu dữ liệu" },
    { value: "other", label: "Vấn đề khác" },
  ],
};

const IssueSelector = ({ control, deviceType }) => {
  const issues = deviceType ? issuesByDeviceType[deviceType] || [] : [];

  return (
    <FormField
      control={control}
      name="issueType"
      render={({ field }) => (
        <FormItem>
          <FormLabel className="text-lg font-semibold">Loại vấn đề</FormLabel>
          <FormControl>
            <Select
              onValueChange={field.onChange}
              defaultValue={field.value}
              disabled={!deviceType}
            >
              <SelectTrigger className="w-full bg-white border border-gray-200 rounded-lg p-3">
                <SelectValue
                  placeholder="Chọn vấn đề với thiết bị của bạn"
                  className="text-gray-500"
                />
              </SelectTrigger>
              <SelectContent className="bg-white border border-gray-200 rounded-lg shadow-lg">
                {issues.map((issue) => (
                  <SelectItem
                    key={issue.value}
                    value={issue.value}
                    className="p-3 flex items-center gap-2 hover:bg-gray-100 cursor-pointer
                    data-[state=checked]:bg-techmate-purple/10 
                    data-[state=checked]:font-semibold 
                    data-[state=checked]:text-techmate-purple 
                    data-[state=checked]:before:content-none 
                    data-[state=checked]:before:hidden
                  "
                  >
                    {issue.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormControl>
        </FormItem>
      )}
    />
  );
};

export default IssueSelector;
