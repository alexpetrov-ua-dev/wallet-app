
export const calculateDailyPoints = (currentDate: Date): number => {
  const month = currentDate.getMonth();
  const day = currentDate.getDate();
  
  // Determine season start (0 = Winter, 1 = Spring, 2 = Summer, 3 = Fall)
  const season = Math.floor(month / 3);
  const seasonStartMonth = season * 3;
  
  // Calculate days since season start
  const dayOfSeason = ((month - seasonStartMonth) * 30) + day;
  
  // First day of season
  if (dayOfSeason === 1) {
    return 2;
  }
  
  // Second day of season
  if (dayOfSeason === 2) {
    return 3;
  }
  
  // Third day onwards
  if (dayOfSeason >= 3) {
    let prevDayPoints = 3;  // points from day 2
    let prevPrevDayPoints = 2;  // points from day 1
    
    // Calculate points for each day up to the current day
    for (let i = 3; i <= dayOfSeason; i++) {
      const currentPoints = (prevDayPoints * 0.6) + prevPrevDayPoints;
      prevPrevDayPoints = prevDayPoints;
      prevDayPoints = currentPoints;
    }
    
    return Math.round(prevDayPoints);
  }
  
  return 0;
}
