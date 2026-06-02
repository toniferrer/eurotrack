import React, { useState, useEffect } from 'react';
import { TransactionFormData, TransactionType } from '../types/Transaction';

interface TransactionFormProps {
  onSubmit: (formData: TransactionFormData) => void;
  categories: string[];
}

const TransactionForm: React.FC<TransactionFormProps> = ({ onSubmit, categories }) => {
  const [formData, setFormData] = useState<TransactionFormData>({
    description: '',
    amount: '',
    type: 'gasto',
    category: categories[0] || '',
    date: new Date().toISOString().split('T')[0]
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validación básica
    if (!formData.description.trim() || !formData.amount || !formData.category) {
      alert('Por favor completa todos los campos');
      return;
    }

    const amount = parseFloat(formData.amount);
    if (isNaN(amount) || amount <= 0) {
      alert('Por favor ingresa un monto válido');
      return;
    }

    onSubmit(formData);
    
    // Resetear formulario
    setFormData({
      description: '',
      amount: '',
      type: 'gasto',
      category: categories[0] || '',
      date: new Date().toISOString().split('T')[0]
    });
  };

  return (
    <div className="card">
      <h2>Añadir Transacción</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="description">Descripción</label>
          <input
            type="text"
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Ej: Compra de supermercado"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="amount">Monto (€)</label>
          <input
            type="number"
            id="amount"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            step="0.01"
            min="0.01"
            placeholder="0.00"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="type">Tipo</label>
          <select
            id="type"
            name="type"
            value={formData.type}
            onChange={handleChange}
            required
          >
            <option value="ingreso">Ingreso</option>
            <option value="gasto">Gasto</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="category">Categoría</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="date">Fecha</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn">
          Añadir Transacción
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;
