import { motion } from "framer-motion";

interface ScoreGaugeProps {
  score: number;
  label?: string;
}

export function ScoreGauge({ score, label = "Resume Score" }: ScoreGaugeProps) {
  // Color calculation based on score
  const getColor = (s: number) => {
    if (s >= 80) return "text-green-500 stroke-green-500";
    if (s >= 60) return "text-yellow-500 stroke-yellow-500";
    return "text-red-500 stroke-red-500";
  };

  const colorClass = getColor(score);
  const circumference = 339.292; // 2 * pi * 54 (radius approx for viewBox 0 0 36 36 scaled)
  // Simplified SVG math for a 36x36 viewbox circle
  // r=15.9155 => C=100
  
  const strokeDasharray = `${score}, 100`;

  return (
    <div className="relative flex flex-col items-center justify-center p-6 bg-card rounded-3xl shadow-sm border border-border/50">
      <div className="relative w-48 h-48">
        <svg viewBox="0 0 36 36" className="w-full h-full circular-chart">
          <path
            className="circle-bg"
            d="M18 2.0845
              a 15.9155 15.9155 0 0 1 0 31.831
              a 15.9155 15.9155 0 0 1 0 -31.831"
          />
          <motion.path
            className={`circle ${colorClass}`}
            strokeDasharray={strokeDasharray}
            initial={{ strokeDasharray: "0, 100" }}
            animate={{ strokeDasharray: strokeDasharray }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            d="M18 2.0845
              a 15.9155 15.9155 0 0 1 0 31.831
              a 15.9155 15.9155 0 0 1 0 -31.831"
          />
          <text x="18" y="20.35" className="percentage text-3xl font-display font-bold fill-current">
            {score}
          </text>
        </svg>
      </div>
      <h3 className="mt-4 text-lg font-semibold text-muted-foreground">{label}</h3>
    </div>
  );
}
