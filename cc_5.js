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

// Tax Calculation (tax rate of 15%)

function calculateTaxes(grossPay) {
    return grossPay * 0.15;
}

// Display Payroll Information 

function processPayroll(employee) {
    let basePay = calculateBasePay(employee.hourlyRate, employee.hoursWorked);

    let overtimePay = calculateOvertimePay(employee.hourlyRate, employee.hoursWorked);

    let grossPay = basePay + overtimePay;

    let taxAmount = calculateTaxes(grossPay);

    let netPay = grossPay - taxAmount;

    return {
        name: employee.name,
        basePay: basePay,
        overtimePay: overtimePay,
        grossPay: grossPay,
        netPay: netPay 
    };
}

// Loop through employees and display payroll information

for (let employee of employees) {
    console.log(processPayroll(employee));
}




