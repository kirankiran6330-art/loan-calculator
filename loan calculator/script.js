function calculateLoan() {
  const principal = parseFloat(document.getElementById('principal').value);
  const annualRate = parseFloat(document.getElementById('rate').value);
  const years = parseFloat(document.getElementById('tenure').value);

  const errorEl = document.getElementById('error');
  const resultEl = document.getElementById('result');

  // Basic validation
  if (isNaN(principal) || isNaN(annualRate) || isNaN(years) ||
      principal <= 0 || annualRate <= 0 || years <= 0) {
    errorEl.textContent = 'Please enter valid positive numbers in all fields.';
    resultEl.style.display = 'none';
    return;
  }

  errorEl.textContent = '';

  const monthlyRate = annualRate / 12 / 100;
  const months = years * 12;

  // Standard EMI formula
  const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
              (Math.pow(1 + monthlyRate, months) - 1);

  const totalPayment = emi * months;
  const totalInterest = totalPayment - principal;

  document.getElementById('emiAmount').textContent = formatCurrency(emi);
  document.getElementById('totalInterest').textContent = formatCurrency(totalInterest);
  document.getElementById('totalPayment').textContent = formatCurrency(totalPayment);

  resultEl.style.display = 'block';
}

function formatCurrency(value) {
  return '₹' + value.toLocaleString('en-IN', { maximumFractionDigits: 0 });
}