import React from 'react';
import { Transaction } from '../types/Transaction';

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

const TransactionList: React.FC<TransactionListProps> = ({ transactions, onDelete }) => {
  if (transactions.length === 0) {
    return (
      <div className="card">
        <h2>Transacciones</h2>
        <p>No hay transacciones registradas.</p>
      </div>
    );
  }

  // Ordenar por fecha (más reciente primero)
  const sortedTransactions = [...transactions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatAmount = (amount: number, type: string) => {
    return new Intl.NumberFormat('es-ES', {
      style: 'currency',
      currency: 'EUR'
    }).format(amount);
  };

  return (
    <div className="card">
      <h2>Transacciones</h2>
      <div style={{ overflowX: 'auto' }}>
        <table className="table">
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Descripción</th>
              <th>Categoría</th>
              <th>Tipo</th>
              <th>Monto</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {sortedTransactions.map(transaction => (
              <tr key={transaction.id}>
                <td>{formatDate(transaction.date)}</td>
                <td>{transaction.description}</td>
                <td>{transaction.category}</td>
                <td>
                  <span className={transaction.type === 'ingreso' ? 'income' : 'expense'}>
                    {transaction.type === 'ingreso' ? 'Ingreso' : 'Gasto'}
                  </span>
                </td>
                <td className={transaction.type === 'ingreso' ? 'income' : 'expense'}>
                  {formatAmount(transaction.amount, transaction.type)}
                </td>
                <td>
                  <button
                    onClick={() => onDelete(transaction.id)}
                    className="btn btn-danger"
                    style={{ padding: '5px 10px', fontSize: '0.8rem' }}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionList;
