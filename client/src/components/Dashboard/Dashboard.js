import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Dashboard.css';
import ExpenseForm from './ExpenseForm';
import ExpenseList from './ExpenseList';
import Summary from './Summary';

const Dashboard = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('/api/expenses', {
        headers: { 'x-auth-token': token }
      });
      setExpenses(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const addExpense = async (expenseData) => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.post('/api/expenses', expenseData, {
        headers: { 'x-auth-token': token }
      });
      setExpenses([res.data, ...expenses]);
      setShowForm(false);
    } catch (err) {
      console.error(err);
    }
  };

  const updateExpense = async (id, expenseData) => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.put(`/api/expenses/${id}`, expenseData, {
        headers: { 'x-auth-token': token }
      });
      setExpenses(expenses.map(exp => exp._id === id ? res.data : exp));
      setEditingExpense(null);
      setShowForm(false);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteExpense = async (id) => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`/api/expenses/${id}`, {
          headers: { 'x-auth-token': token }
        });
        setExpenses(expenses.filter(exp => exp._id !== id));
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleEdit = (expense) => {
    setEditingExpense(expense);
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingExpense(null);
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="dashboard">
      <div className="container">
        <Summary expenses={expenses} />
        
        <div className="dashboard-actions">
          <button 
            className="btn-add-expense" 
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? 'Cancel' : '+ Add Expense'}
          </button>
        </div>

        {showForm && (
          <ExpenseForm 
            onSubmit={editingExpense ? updateExpense : addExpense}
            onCancel={handleCancelForm}
            expense={editingExpense}
          />
        )}

        <ExpenseList 
          expenses={expenses}
          onDelete={deleteExpense}
          onEdit={handleEdit}
        />
      </div>
    </div>
  );
};

export default Dashboard;
