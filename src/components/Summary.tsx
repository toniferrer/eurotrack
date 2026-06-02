import React from 'react';
import { Summary as SummaryType } from '../types/Transaction';

interface SummaryProps {
  summary: SummaryType;
}

const Summary: React.FC<SummaryProps> = ({ summary }) => {
  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount);
  };

  const balanceClass = summary.balance >= 0 ? 'balance-positive' : 'balance-negative';

  return (
    <div className="card">
      <h2>Resumen Financiero</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '20px' }}>
        <div style={{ background: '#e8f5e9', padding: '15px', borderRadius: '8px', textAlign: 'center' }}>
          <h3>Ingresos Totales</h3>
          <p style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--success-color)' }}>
            {formatAmount(summary.totalIncome)}
          </p>
        </div>
        
        <div style={{ background: '#ffebee', padding: '15px', borderRadius: '8px', textAlign: 'center' }}>
          <h3>Gastos Totales</h3>
          <p style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--danger-color)' }}>
            {formatAmount(summary.totalExpense)}
          </p>
        </div>
        
        <div style={{ background: '#e3f2fd', padding: '15px', borderRadius: '8px', textAlign: 'center' }}>
          <h3>Saldo Actual</h3>
          <p style={{ fontSize: '1.5rem', fontWeight: '700' }} className={balanceClass}>
            {formatAmount(summary.balance)}
          </p>
        </div>
      </div>

      {Object.keys(summary.transactionsByCategory).length > 0 && (
        <div>
          <h3>Por Categoría</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '10px' }}>
            {Object.entries(summary.transactionsByCategory).map(([category, amounts]) => (
              <div key={category} style={{ 
                background: 'white', 
                padding: '10px', 
                borderRadius: '4px',
                border: '1px solid #ddd'
              }}>
                <h4>{category}</h4>
                <p style={{ color: 'var(--success-color)' }}>
                  Ingresos: {formatAmount(amounts.income)}
                </p>
                <p style={{ color: 'var(--danger-color)' }}>
                  Gastos: {formatAmount(amounts.expense)}
                </p>
                <p style={{ fontWeight: '600' }}>
                  Neto: {formatAmount(amounts.income - amounts.expense)}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Summary;
