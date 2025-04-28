import React from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import {
  Smartphone,
  Laptop,
  Tablet,
  Settings,
  CheckCircle2,
} from "lucide-react";

export const deviceTypes = [
  {
    id: "phone",
    name: "Điện thoại",
    icon: Smartphone,
    description: "Sửa các loại điện thoại di động",
  },
  {
    id: "laptop",
    name: "Máy tính",
    icon: Laptop,
    description: "Sửa máy tính xách tay và PC",
  },
  {
    id: "tablet",
    name: "Máy tính bảng",
    icon: Tablet,
    description: "Sửa các loại máy tính bảng",
  },
  {
    id: "software",
    name: "Phần mềm",
    icon: Settings,
    description: "Xử lý lỗi phần mềm và phục hồi dữ liệu",
  },
];

const DeviceSelector = ({ control }) => {
  return (
    <FormField
      control={control}
      name="deviceType"
      render={({ field }) => (
        <FormItem className="space-y-3">
          <FormLabel className="text-lg font-semibold">
            Chọn loại thiết bị
          </FormLabel>
          <FormControl>
            <RadioGroup
              onValueChange={field.onChange}
              value={field.value}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              {deviceTypes.map((device) => {
                const Icon = device.icon;
                const isSelected = field.value === device.id;

                return (
                  <div key={device.id} className="group">
                    <RadioGroupItem
                      value={device.id}
                      id={device.id}
                      className="peer hidden"
                    />
                    <Label
                      htmlFor={device.id}
                      className={`relative flex flex-col items-center justify-between rounded-md border-2 bg-white p-4 cursor-pointer 
                        transition-all duration-300 ease-in-out
                        ${
                          isSelected
                            ? "border-techmate-purple bg-techmate-purple/10 shadow-lg scale-105"
                            : "border-muted hover:border-techmate-purple hover:bg-techmate-purple/5 hover:shadow-md hover:scale-[1.02]"
                        }
                      `}
                    >
                      <span
                        className={`absolute top-2 right-2 transition-all duration-300 ${
                          isSelected
                            ? "opacity-100 scale-100"
                            : "opacity-0 scale-0"
                        }`}
                      >
                        <CheckCircle2 className="w-6 h-6 text-techmate-purple" />
                      </span>
                      <div
                        className={`mb-3 rounded-full p-3 transition-all duration-300 ${
                          isSelected
                            ? "bg-techmate-purple"
                            : "bg-techmate-purple/10 group-hover:bg-techmate-purple/20"
                        }`}
                      >
                        <Icon
                          className={`h-6 w-6 transition-all duration-300 ${
                            isSelected
                              ? "text-white"
                              : "text-techmate-purple group-hover:scale-110"
                          }`}
                        />
                      </div>
                      <div className="text-center">
                        <p
                          className={`text-base font-medium leading-none mb-2 transition-all duration-300 ${
                            isSelected ? "text-techmate-purple font-bold" : ""
                          }`}
                        >
                          {device.name}
                        </p>
                        <p
                          className={`text-sm text-gray-500 transition-colors duration-300 ${
                            isSelected ? "text-techmate-purple/70" : ""
                          }`}
                        >
                          {device.description}
                        </p>
                      </div>
                    </Label>
                  </div>
                );
              })}
            </RadioGroup>
          </FormControl>
        </FormItem>
      )}
    />
  );
};

export default DeviceSelector;
