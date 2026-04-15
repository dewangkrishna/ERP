interface StatCardProps {
  label: string;
  value: string | number;
  trend?: string;
  trendType?: "positive" | "negative" | "neutral";
  icon?: React.ReactNode;
}

const StatCard = ({ label, value, trend, trendType, icon }: StatCardProps) => {
  const trendColors = {
    positive: "text-green-glow bg-green-10",
    negative: "text-red-glow bg-red-10",
    neutral: "text-text-secondary bg-white-5",
  };

  return (
    <div className="glass-card p-6 flex flex-col gap-4">
      <div className="flex justify-between items-start">
        <div className="w-10 h-10 bg-white-5 rounded-xl flex items-center justify-center text-accent-amber font-bold">
          {icon}
        </div>
        {trend && (
          <span className={`text-xs font-semibold px-2 py-1 rounded-md ${trendColors[trendType || "neutral"]}`}>
            {trend}
          </span>
        )}
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="text-sm text-text-secondary font-medium">{label}</h3>
        <p className="font-heading text-[1.75rem] font-bold text-text-primary">{value}</p>
      </div>
    </div>
  );
};

export default StatCard;
