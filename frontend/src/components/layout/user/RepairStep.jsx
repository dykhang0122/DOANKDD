const RepairStep = ({ number, title, description }) => {
  return (
    <div className="flex items-start gap-4">
      <div className="flex-shrink-0">
        <div className="w-8 h-8 rounded-full bg-techfix-purple text-white flex items-center justify-center font-semibold">
          {number}
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold mb-1">{title}</h3>
        <p className="text-gray-600 text-sm">{description}</p>
      </div>
    </div>
  );
};

export default RepairStep;
