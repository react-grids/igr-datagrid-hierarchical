# React Hierarchical Grid & Data Grid — Fintech Trading Dashboard

A production-quality **React fintech sample application** built with [Ignite UI for React](https://www.infragistics.com/products/ignite-ui-react) featuring a **Hierarchical Grid** (master-detail drill-down) alongside a flat **Data Grid** — all inside a draggable, resizable **Tile Manager** layout with Material Dark theming.

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-blue?style=for-the-badge&logo=github)](https://react-grids.github.io/igr-datagrid-hierarchical/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![Ignite UI](https://img.shields.io/badge/Ignite_UI-React-orange?style=flat-square)](https://www.infragistics.com/products/ignite-ui-react)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

**[View Live Demo](https://react-grids.github.io/igr-datagrid-hierarchical/)** | [Ignite UI Hierarchical Grid Docs](https://www.infragistics.com/products/ignite-ui-react/react/components/grids/hierarchical-grid/overview) | [Ignite UI Data Grid Docs](https://www.infragistics.com/products/ignite-ui-react/react/components/grids/grid/overview)

---

![React Hierarchical Grid Fintech Dashboard](images/app_sample.jpg)

---

## What Is a React Hierarchical Grid?

A **React Hierarchical Grid** (also called a master-detail grid or nested grid) renders **parent-child-grandchild** relationships where each level can have its own column schema, sorting, filtering, and selection. Unlike a Tree Grid — which shares a single column definition across all depths — a Hierarchical Grid uses **Row Islands** to define independent column layouts per hierarchy level.

This makes it ideal for scenarios where each level represents a fundamentally different entity:

| Level | Entity | Columns |
|-------|--------|---------|
| Root | **Client** | Code, Name, Strategy, Risk Profile, AUM, YTD %, P&L, Status |
| Child | **Account** | Account ID, Type, Currency, Cash, Margin Used, Equity, P&L |
| Grandchild | **Position** | Symbol, Instrument, Sector, Shares, Price, Avg Cost, Market Value, P&L, Chg % |

### Hierarchical Grid vs. Tree Grid — When to Use Which

| Feature | Hierarchical Grid | Tree Grid |
|---------|-------------------|-----------|
| **Column schema** | Different columns at each level | Same columns at every level |
| **Best for** | Heterogeneous parent-child entities (Client > Account > Position) | Homogeneous recursive data (Org chart, file system, category tree) |
| **Row Islands** | Yes — each level is a separate `IgrRowIsland` | No — single column set with `childDataKey` |
| **Expand behavior** | Opens a nested grid inside the parent row | Indents child rows in-place |
| **Filtering / Sorting** | Independent per level | Shared across all levels |

> **See also:** [React Tree Grid vs Data Grid — Fintech Portfolio Demo](https://github.com/react-grids/igr-datagrid-treegrid) for a side-by-side comparison using the Tree Grid approach.

---

## Features

### React Hierarchical Grid (Prime Brokerage Book)
- **3-level drill-down**: Client > Account > Position with distinct column schemas per level
- **17 institutional clients** with realistic AUM, strategy, risk profile, and status data
- **Row Islands** (`IgrRowIsland`) for independent child grids with their own columns
- **Auto-expand on load** — first client's full hierarchy opens automatically
- **Row selection** — click a client to cross-filter the Trade Blotter
- **Sorting & filtering** at the root level; child bands remain clean
- **Conditional cell styling** — P&L up/down arrows, risk profile pills, status badges
- **Custom cell templates** — symbol chips, side pills (BUY/SELL), currency formatting

### React Data Grid (Trade Blotter)
- **2,500 virtualized rows** with smooth 60fps scrolling
- **Cross-grid filtering** — selecting a client in the Hierarchical Grid filters trades by client code
- **Filter chip UI** with one-click clear
- **Sortable, filterable columns** with type-aware formatting (currency, time, percent)
- **Custom body templates** for every column type

### Tile Manager Layout
- **Draggable, resizable tiles** powered by `IgrTileManager`
- **Responsive 2-column layout** that fills the viewport
- **Material Dark theme** with consistent design tokens across all components

---

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| [React 19](https://react.dev) | UI framework |
| [TypeScript](https://www.typescriptlang.org/) | Type safety |
| [Ignite UI for React](https://www.infragistics.com/products/ignite-ui-react) | Hierarchical Grid, Data Grid, Tile Manager |
| [Vite](https://vite.dev) | Build tooling |
| [GitHub Pages](https://pages.github.com/) | Hosting |

---

## Quick Start

```bash
# Clone the repository
git clone https://github.com/react-grids/igr-datagrid-hierarchical.git
cd igr-datagrid-hierarchical

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173/igr-datagrid-hierarchical/](http://localhost:5173/igr-datagrid-hierarchical/) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

---

## Project Structure

```
igr-datagrid-hierarchical/
├── src/
│   ├── App.tsx          # Main dashboard — Hierarchical Grid + Data Grid
│   ├── App.css          # Dark theme styling, grid pills, conditional formatting
│   ├── main.tsx         # React entry point
│   └── index.css        # Global reset
├── images/
│   └── app_sample.jpg   # Dashboard screenshot
├── index.html           # Vite HTML entry
├── vite.config.ts       # Vite config with GitHub Pages base path
├── tsconfig.json        # TypeScript configuration
└── package.json         # Dependencies and scripts
```

---

## How the Hierarchical Grid Works

### Data Model

The hierarchical data is a nested TypeScript structure where each level has its own shape:

```typescript
type Client = {
  code: string;          // e.g. 'HRZN'
  name: string;          // 'Horizon Capital Partners'
  strategy: string;      // 'Long/Short Equity'
  riskProfile: 'Conservative' | 'Balanced' | 'Aggressive' | 'Hedge';
  aum: number;
  ytdReturn: number;
  pnl: number;
  status: 'Active' | 'Review' | 'Restricted';
  accounts: Account[];   // child data
};

type Account = {
  accountId: string;
  type: 'Margin' | 'Cash' | 'Custody' | 'Swap';
  currency: 'USD' | 'EUR' | 'GBP' | 'JPY';
  cash: number;
  marginUsed: number;
  equity: number;
  pnl: number;
  positions: Position[]; // grandchild data
};

type Position = {
  symbol: string;
  instrument: string;
  shares: number;
  price: number;
  avgCost: number;
  marketValue: number;
  pnl: number;
  change: number;
  sector: string;
};
```

### JSX — Row Islands

```tsx
<IgrHierarchicalGrid
  data={clients}
  primaryKey="code"
  autoGenerate={false}
  allowFiltering={true}
  rowSelection="single"
>
  <IgrColumn field="code" header="Code" />
  <IgrColumn field="name" header="Client" />
  {/* ... more root columns */}

  <IgrRowIsland childDataKey="accounts" primaryKey="accountId">
    <IgrColumn field="accountId" header="Account" />
    <IgrColumn field="type" header="Type" />
    {/* ... account-level columns */}

    <IgrRowIsland childDataKey="positions" primaryKey="symbol">
      <IgrColumn field="symbol" header="Symbol" />
      <IgrColumn field="instrument" header="Instrument" />
      {/* ... position-level columns */}
    </IgrRowIsland>
  </IgrRowIsland>
</IgrHierarchicalGrid>
```

### Cross-Grid Selection & Filtering

Selecting a row in the Hierarchical Grid filters the Data Grid in real time:

```tsx
const onClientSelection = (e: CustomEvent) => {
  const selected = e.detail?.[0];
  if (selected?.code) setClientFilter(selected.code);
  else setClientFilter(null);
};

const filteredTrades = useMemo(
  () => clientFilter
    ? ALL_TRADES.filter(t => t.client === clientFilter)
    : ALL_TRADES,
  [clientFilter]
);
```

### Programmatic Row Expansion

Auto-expand the first client's full hierarchy on load:

```tsx
const hierGridRef = useCallback((grid: any) => {
  if (!grid) return;
  setTimeout(() => {
    grid.toggleRow(clients[0].code);        // expand client
    setTimeout(() => {
      const childGrids = grid.getChildGrids();
      for (const child of childGrids) {
        for (const acct of clients[0].accounts) {
          child.toggleRow(acct.accountId);   // expand each account
        }
      }
    }, 500);
  }, 500);
}, []);
```

---

## React Grid Best Practices for Fintech Applications

### 1. Use the Right Grid for Your Data Shape

- **Flat data** (trades, orders, ticks) -> `IgrGrid` (Data Grid)
- **Recursive same-schema data** (org charts, categories, portfolios by asset class) -> `IgrTreeGrid`
- **Parent-child with different schemas** (client > account > position) -> `IgrHierarchicalGrid`

### 2. Performance with Large Datasets

- Enable **virtualization** (built-in with Ignite UI grids) for smooth scrolling at 10,000+ rows
- Use `primaryKey` on every grid and row island for efficient change detection
- Generate data once at module level — avoid creating arrays inside `render()`

### 3. Grid Selection Patterns

- **Single row selection** (`rowSelection="single"`) for master-detail filtering
- **Multi-row selection** (`rowSelection="multiple"`) for bulk operations (export, delete)
- **Cell selection** for spreadsheet-like editing workflows
- Wire selection events to cross-filter other components (charts, grids, summaries)

### 4. Conditional Cell Formatting

Use `bodyTemplate` to render custom JSX based on cell values:

```tsx
const pnlTemplate = (ctx) => {
  const v = ctx.cell.value ?? 0;
  const cls = v > 0 ? 'pnl-up' : v < 0 ? 'pnl-down' : 'pnl-flat';
  return <span className={`pnl-cell ${cls}`}>{formatCurrency(v)}</span>;
};

<IgrColumn field="pnl" bodyTemplate={pnlTemplate} />
```

### 5. Theming

- Import the dark Material theme: `igniteui-webcomponents-grids/grids/themes/dark/material.css`
- Use CSS custom properties (`--ig-size`, `--ig-gray-*`) for consistent dark mode
- Set `--ig-size: var(--ig-size-small)` for high-density financial data

---

## Common Fintech Grid Scenarios

| Scenario | Grid Type | Why |
|----------|-----------|-----|
| Trade blotter / order book | Data Grid | Flat rows, high volume, real-time updates |
| Portfolio holdings (by asset class) | Tree Grid | Recursive roll-up with shared columns |
| Prime brokerage (client > account > position) | Hierarchical Grid | Each level has different columns |
| Risk matrix / exposure report | Pivot Grid | Cross-tabulation with aggregation |
| Watchlist / market movers | Data Grid | Simple flat list with live cell updates |
| Audit trail / transaction log | Data Grid | Flat, sortable, filterable |
| Fund of funds (fund > sub-fund > holding) | Hierarchical Grid | Nested entities with distinct schemas |

---

## Related Projects

| Project | Grid Type | Description |
|---------|-----------|-------------|
| [igr-datagrid-treegrid](https://github.com/react-grids/igr-datagrid-treegrid) | Tree Grid + Data Grid | Portfolio manager with Tree Grid roll-up vs. flat trade blotter |

---

## Deployment

This project deploys automatically to GitHub Pages on every push to `main` via the included GitHub Actions workflow (`.github/workflows/deploy.yml`).

**Live URL:** [https://react-grids.github.io/igr-datagrid-hierarchical/](https://react-grids.github.io/igr-datagrid-hierarchical/)

---

## Keywords

React Hierarchical Grid, React Data Grid, React Nested Grid, React Master Detail Grid, React Fintech Dashboard, React Trading App, React Grid Component, React Grid Selection, React Grid Filtering, React Grid Sorting, React Grid Virtualization, React Tile Manager, Ignite UI for React, React TypeScript Grid, React Financial Grid, React Prime Brokerage, React Portfolio Dashboard, React Grid Row Islands, React Grid Cell Templates, React Grid Conditional Formatting, React Grid Dark Theme, React Grid Material Design

---

## License

This sample application is provided under the [MIT License](LICENSE). Ignite UI for React components require a [valid license](https://www.infragistics.com/products/ignite-ui-react/react/components/general-licensing) for production use.
