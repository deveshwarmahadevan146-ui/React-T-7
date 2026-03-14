import { useState, useMemo } from "react";

function ExpensiveCalculation() {
  const [numbers] = useState([10, 20, 30, 40, 50]);

  const average = useMemo(() => {
    console.log("Calculating average...");

    let total = 0;

    for (let i = 0; i < numbers.length; i++) {
      for (let j = 0; j < 10000000; j++) {} // simulate heavy work
      total += numbers[i];
    }

    return total / numbers.length;
  }, [numbers]);

  return (
    <div>
      <h2>Expensive Calculation (useMemo)</h2>
      <p>Numbers: {numbers.join(", ")}</p>
      <p>Average: {average}</p>
    </div>
  );
}

export default ExpensiveCalculation;