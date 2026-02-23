// Employee Information

let employees = [
  { name: "Alice", hourlyRate: 15, hoursWorked: 40 },
  { name: "Bob", hourlyRate: 20, hoursWorked: 35 },
  { name: "Charlie", hourlyRate: 10, hoursWorked: 38 },
  { name: "Ashley", hourlyRate: 18, hoursWorked: 42 }
];

// Base Pay Calculation

function calculateBasePay(rate, hours) {
    if (hours > 40) {
        return rate * 40;
    } else {
        return rate * hours;
    }
}
// Overtime Pay Calculation

function calculateOvertimePay(rate, hours) {
    if (hours > 40) {
        const overtimeHours = hours - 40;
        return overtimeHours * rate * 1.5;
    } else {
        return 0;
    }
}

// Gross Pay Calculation (Tax Deduction)
function calculateGrossPay(rate, hours) {
   return grossPay * 0.15;
}


