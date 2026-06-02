import React from 'react';
import { TransactionForm, TransactionList, Summary, FilterControls } from './components';
import { useTransactions } from './hooks';

const App: React.FC = () => {
  const {
    filteredTransactions,
    filters,
    setFilters,
    addTransaction,
    deleteTransaction,
    getSummary,
    getCategories,
    getUsedCategories
  } = useTransactions();

  const categories = getCategories();
  const usedCategories = getUsedCategories();
  const allCategories = ['todos', ...categories];
  const summary = getSummary();

  const handleSubmit = (formData: any) => {
    addTransaction(formData);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta transacción?')) {
      deleteTransaction(id);
    }
  };

  return (
    <div className="container">
      <header>
        <h1>Seguimiento de Gastos e Ingresos</h1>
        <p>Gestiona tus finanzas personales de manera sencilla</p>
      </header>

      <main>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div>
            <TransactionForm 
              onSubmit={handleSubmit} 
              categories={categories} 
            />
          </div>
          <div>
            <Summary summary={summary} />
          </div>
        </div>

        <FilterControls
          filters={filters}
          onFilterChange={setFilters}
          categories={allCategories}
        />

        <TransactionList
          transactions={filteredTransactions()}
          onDelete={handleDelete}
        />
      </main>

      <footer style={{ textAlign: 'center', marginTop: '40px', padding: '20px', color: '#666' }}>
        <p>© {new Date().getFullYear()} - Aplicación de Seguimiento Financiero</p>
      </footer>
    </div>
  );
};

export default App;
