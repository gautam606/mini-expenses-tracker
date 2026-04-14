import React from 'react';
import './Summary.css';

const Summary = ({ expenses }) => {
  const calculateTotals = () => {
    let totalIncome = 0;
    let totalExpenses = 0;

    expenses.forEach(expense => {
      if (expense.type === 'income') {
        totalIncome += expense.amount;
      } else {
        totalExpenses += expense.amount;
      }
    });

    return {
      income: totalIncome,
      expenses: totalExpenses,
      balance: totalIncome - totalExpenses
    };
  };

  const totals = calculateTotals();

  return (
    <div className="summary">
      <div className="summary-card balance">
        <div className="summary-icon">💰</div>
        <div className="summary-content">
          <p className="summary-label">Balance</p>
          <h2 className={totals.balance >= 0 ? 'positive' : 'negative'}>
            ${Math.abs(totals.balance).toFixed(2)}
          </h2>
        </div>
      </div>

      <div className="summary-card income">
        <div className="summary-icon">📈</div>
        <div className="summary-content">
          <p className="summary-label">Total Income</p>
          <h2>${totals.income.toFixed(2)}</h2>
        </div>
      </div>

      <div className="summary-card expenses">
        <div className="summary-icon">📉</div>
        <div className="summary-content">
          <p className="summary-label">Total Expenses</p>
          <h2>${totals.expenses.toFixed(2)}</h2>
        </div>
      </div>
    </div>
  );
};

export default Summary;
