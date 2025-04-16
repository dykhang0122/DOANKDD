import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";

const ColorPage = () => {
  const [currentColor, setCurrentColor] = useState(
    "#" + Math.floor(Math.random() * 16777215).toString(16)
  );

  const generateRandomColor = () => {
    const newColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
    setCurrentColor(newColor);
  };

  const handleGenerateRandomColor = () => {
    generateRandomColor();
    toast({
      title: "Color generated",
      description: "The color has been generated successfully",
    });
  };

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Random Color Generator</h1>

      <div
        className="w-full h-64 rounded-lg shadow-lg transition-colors duration-500"
        style={{ backgroundColor: currentColor }}
      />

      <div className="space-y-4">
        <p className="text-lg">
          Current Color: <span className="font-mono">{currentColor}</span>
        </p>
        <Button
          onClick={handleGenerateRandomColor}
          className="bg-blue-500 hover:bg-blue-600 text-white"
        >
          Generate New Color
        </Button>
      </div>
    </div>
  );
};

export default ColorPage;
