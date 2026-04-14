import React from 'react';
import './ExpenseList.css';

const ExpenseList = ({ expenses, onDelete, onEdit }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getCategoryIcon = (category) => {
    const icons = {
      Food: '🍔',
      Transportation: '🚗',
      Entertainment: '🎬',
      Shopping: '🛍️',
      Bills: '📄',
      Healthcare: '⚕️',
      Education: '📚',
      Other: '💼'
    };
    return icons[category] || '💰';
  };

  if (expenses.length === 0) {
    return (
      <div className="expense-list-empty">
        <p>No transactions yet. Add your first transaction!</p>
      </div>
    );
  }

  return (
    <div className="expense-list">
      <h3>Recent Transactions</h3>
      <div className="expense-items">
        {expenses.map((expense) => (
          <div key={expense._id} className={`expense-item ${expense.type}`}>
            <div className="expense-icon">
              {getCategoryIcon(expense.category)}
            </div>
            <div className="expense-details">
              <h4>{expense.title}</h4>
              <p className="expense-meta">
                {expense.category} • {formatDate(expense.date)}
              </p>
              {expense.description && (
                <p className="expense-description">{expense.description}</p>
              )}
            </div>
            <div className="expense-amount">
              <span className={expense.type}>
                {expense.type === 'income' ? '+' : '-'}${expense.amount.toFixed(2)}
              </span>
            </div>
            <div className="expense-actions">
              <button onClick={() => onEdit(expense)} className="btn-edit">
                ✏️
              </button>
              <button onClick={() => onDelete(expense._id)} className="btn-delete">
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExpenseList;
