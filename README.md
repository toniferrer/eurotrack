# Aplicación de Seguimiento de Gastos e Ingresos

Una aplicación web construida con React y TypeScript para gestionar y hacer seguimiento de tus finanzas personales.

## Características

- **Registro de transacciones**: Añade ingresos y gastos con descripción, monto, categoría y fecha
- **Categorías predefinidas**: Alimentación, Transporte, Vivienda, Ocio, Trabajo, Educación, Salud, Ahorros, Inversiones, Otros
- **Filtros avanzados**: Filtra por tipo (ingreso/gasto), categoría y rango de fechas
- **Resumen financiero**: Visualiza ingresos totales, gastos totales y saldo actual
- **Análisis por categoría**: Ve el desglose de ingresos y gastos por categoría
- **Persistencia de datos**: Las transacciones se guardan en el almacenamiento local del navegador
- **Diseño responsive**: Adaptado para diferentes tamaños de pantalla

## Tecnologías utilizadas

- **Frontend**: React 18 + TypeScript
- **Build tool**: Vite
- **Estilos**: CSS puro con variables CSS
- **Almacenamiento**: localStorage del navegador

## Instalación

1. Clona este repositorio o descarga los archivos
2. Navega al directorio del proyecto:
   ```bash
   cd gastos-ingresos
   ```
3. Instala las dependencias:
   ```bash
   npm install
   ```
4. Inicia la aplicación en modo desarrollo:
   ```bash
   npm run dev
   ```
5. Abre tu navegador y ve a `http://localhost:5173`

## Scripts disponibles

- `npm run dev`: Inicia el servidor de desarrollo
- `npm run build`: Compila la aplicación para producción
- `npm run preview`: Previsualiza la versión de producción

## Estructura del proyecto

```
gastos-ingresos/
├── public/                    # Archivos estáticos
├── src/
│   ├── components/           # Componentes React
│   │   ├── FilterControls.tsx
│   │   ├── Summary.tsx
│   │   ├── TransactionForm.tsx
│   │   └── TransactionList.tsx
│   ├── hooks/                # Hooks personalizados
│   │   └── useTransactions.ts
│   ├── types/                # Tipos TypeScript
│   │   └── Transaction.ts
│   ├── App.tsx               # Componente principal
│   ├── main.tsx             # Punto de entrada
│   ├── index.css            # Estilos globales
│   └── vite-env.d.ts         # Declaraciones de tipos para Vite
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Uso

1. **Añadir una transacción**: Completa el formulario con la descripción, monto, tipo, categoría y fecha, luego haz clic en "Añadir Transacción"
2. **Filtrar transacciones**: Usa los controles de filtro para ver transacciones específicas
3. **Eliminar una transacción**: Haz clic en el botón "Eliminar" junto a la transacción que deseas eliminar
4. **Ver resumen**: El resumen financiero se actualiza automáticamente según los filtros aplicados

## Personalización

Puedes personalizar la aplicación modificando:

- **Categorías**: Edita el array `CATEGORIES` en `src/hooks/useTransactions.ts`
- **Estilos**: Modifica los estilos en `src/index.css`
- **Moneda**: Cambia el formato de moneda en los componentes que usan `Intl.NumberFormat`

## Contribuciones

Las contribuciones son bienvenidas. Si encuentras algún error o tienes sugerencias de mejora, por favor abre un issue o envía un pull request.

## Licencia

Este proyecto está bajo la Licencia MIT.
