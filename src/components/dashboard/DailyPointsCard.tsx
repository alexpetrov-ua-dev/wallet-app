import { calculateDailyPoints } from '@/utils/points';

interface DailyPointsCardProps {
  dailyPoints: number;
}

export function DailyPointsCard({ dailyPoints }: DailyPointsCardProps) {
  // If dailyPoints is 0, calculate based on current date
  const points = dailyPoints === 0 ? calculateDailyPoints(new Date()) : dailyPoints;
  const formattedPoints = points > 1000 ? `${Math.round(points / 1000)}K` : points;

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm">
      <h2 className="text-sm font-bold text-primary-text">Daily Points</h2>
      <div className="text-sm text-secondary-text mt-1">
        {formattedPoints}
      </div>
    </div>
  );
} 