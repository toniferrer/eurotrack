import { useState, useEffect, useCallback } from 'react';
import { Transaction, TransactionType, TransactionFormData, FilterOptions, Summary } from '../types/Transaction';

const CATEGORIES = [
  'Alimentación',
  'Transporte',
  'Vivienda',
  'Ocio',
  'Trabajo',
  'Educación',
  'Salud',
  'Ahorros',
  'Inversiones',
  'Otros'
];

const STORAGE_KEY = 'transactions';

export const useTransactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [filters, setFilters] = useState<FilterOptions>({
    type: 'todos',
    category: 'todos',
    startDate: '',
    endDate: ''
  });

  // Cargar transacciones desde localStorage
  useEffect(() => {
    const savedTransactions = localStorage.getItem(STORAGE_KEY);
    if (savedTransactions) {
      try {
        const parsed = JSON.parse(savedTransactions);
        const transactionsWithDates = parsed.map((t: any) => ({
          ...t,
          date: new Date(t.date),
          createdAt: new Date(t.createdAt)
        }));
        setTransactions(transactionsWithDates);
      } catch (error) {
        console.error('Error al cargar transacciones:', error);
      }
    }
  }, []);

  // Guardar transacciones en localStorage
  useEffect(() => {
    if (transactions.length > 0) {
      const transactionsToSave = transactions.map(t => ({
        ...t,
        date: t.date.toISOString(),
        createdAt: t.createdAt.toISOString()
      }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactionsToSave));
    }
  }, [transactions]);

  // Añadir nueva transacción
  const addTransaction = useCallback((formData: TransactionFormData) => {
    const newTransaction: Transaction = {
      id: Date.now().toString(),
      description: formData.description,
      amount: parseFloat(formData.amount),
      type: formData.type,
      category: formData.category,
      date: new Date(formData.date),
      createdAt: new Date()
    };
    setTransactions(prev => [...prev, newTransaction]);
  }, []);

  // Eliminar transacción
  const deleteTransaction = useCallback((id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  }, []);

  // Filtrar transacciones
  const filteredTransactions = useCallback(() => {
    return transactions.filter(transaction => {
      // Filtrar por tipo
      if (filters.type !== 'todos' && transaction.type !== filters.type) {
        return false;
      }
      
      // Filtrar por categoría
      if (filters.category !== 'todos' && transaction.category !== filters.category) {
        return false;
      }

      // Filtrar por fecha de inicio
      if (filters.startDate && new Date(transaction.date) < new Date(filters.startDate)) {
        return false;
      }

      // Filtrar por fecha de fin
      if (filters.endDate && new Date(transaction.date) > new Date(filters.endDate)) {
        return false;
      }

      return true;
    });
  }, [transactions, filters]);

  // Calcular resumen
  const getSummary = useCallback((): Summary => {
    const filtered = filteredTransactions();
    
    const summary: Summary = {
      totalIncome: 0,
      totalExpense: 0,
      balance: 0,
      transactionsByCategory: {}
    };

    filtered.forEach(transaction => {
      const amount = transaction.amount;
      
      if (transaction.type === 'ingreso') {
        summary.totalIncome += amount;
      } else {
        summary.totalExpense += amount;
      }

      // Inicializar categoría si no existe
      if (!summary.transactionsByCategory[transaction.category]) {
        summary.transactionsByCategory[transaction.category] = {
          income: 0,
          expense: 0
        };
      }

      // Sumar por categoría
      if (transaction.type === 'ingreso') {
        summary.transactionsByCategory[transaction.category].income += amount;
      } else {
        summary.transactionsByCategory[transaction.category].expense += amount;
      }
    });

    summary.balance = summary.totalIncome - summary.totalExpense;
    
    return summary;
  }, [filteredTransactions]);

  // Obtener categorías disponibles
  const getCategories = useCallback(() => {
    return CATEGORIES;
  }, []);

  // Obtener todas las categorías usadas en transacciones
  const getUsedCategories = useCallback(() => {
    const categories = new Set<string>();
    transactions.forEach(t => categories.add(t.category));
    return Array.from(categories);
  }, [transactions]);

  return {
    transactions,
    filteredTransactions,
    filters,
    setFilters,
    addTransaction,
    deleteTransaction,
    getSummary,
    getCategories,
    getUsedCategories
  };
};

export default useTransactions;
