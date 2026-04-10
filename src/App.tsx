// ---------------------------------------------------------------------------
// App.tsx — Prime Brokerage Dashboard
//
// Two grids side-by-side in a Tile Manager layout:
//
//   LEFT  — IgrHierarchicalGrid  (Client → Account → Position)
//           Uses IgrRowIsland for each child level so every level gets its
//           own column schema. This is the key difference vs. a Tree Grid.
//
//   RIGHT — IgrGrid              (flat Trade Blotter, 2 500 rows)
//           Selecting a client in the left grid cross-filters the blotter.
//
// Data & types live in ./data.ts and ./types.ts.
// Cell templates (P&L arrows, pills, chips) live in ./templates.tsx.
// ---------------------------------------------------------------------------

import { useCallback, useRef, useMemo, useState } from 'react';
import {
  IgrGrid,
  IgrHierarchicalGrid,
  IgrRowIsland,
  IgrColumn,
} from 'igniteui-react-grids';
import { IgrTileManager, IgrTile } from 'igniteui-react';

// Ignite UI dark Material theme
import 'igniteui-webcomponents/themes/dark/material.css';
import 'igniteui-webcomponents-grids/grids/themes/dark/material.css';

import { clients, ALL_TRADES } from './data';
import {
  pnlTemplate,
  changeTemplate,
  sideTemplate,
  symbolTemplate,
  statusTemplate,
  riskTemplate,
} from './templates';
import './App.css';

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

function App() {
  // ── Cross-grid filtering state ──────────────────────────────────────────
  // When a client row is selected in the Hierarchical Grid, we store its
  // code here so the Trade Blotter filters to that client's executions.
  const [clientFilter, setClientFilter] = useState<string | null>(null);

  const filteredTrades = useMemo(
    () => (clientFilter ? ALL_TRADES.filter((t) => t.client === clientFilter) : ALL_TRADES),
    [clientFilter]
  );

  // ── Auto-expand first client on mount ───────────────────────────────────
  // Uses a ref callback so we get the grid instance as soon as React mounts
  // the component. We then expand the first client row and all its child
  // account rows so the 3-level hierarchy is visible immediately.
  const expanded = useRef(false);
  const hierGridRef = useCallback((ref: any) => {
    if (!ref || expanded.current) return;
    expanded.current = true;
    const grid = ref as any;

    const tryExpand = () => {
      try {
        // Step 1: expand the first client row
        grid.toggleRow(clients[0].code);

        // Step 2: expand every account row under that client
        setTimeout(() => {
          const accountGrids = grid.getChildGrids?.() ?? [];
          const accounts = clients[0].accounts;
          for (const accountGrid of accountGrids) {
            for (const acct of accounts) {
              try { accountGrid.toggleRow(acct.accountId); } catch { /* skip */ }
            }
          }

          // Step 3: expand all position-level rows (grandchild grids)
          setTimeout(() => {
            const allChildGrids = grid.getChildGrids?.() ?? [];
            for (const childGrid of allChildGrids) {
              for (const acct of accounts) {
                for (const pos of acct.positions) {
                  try { childGrid.toggleRow(pos.symbol); } catch { /* skip */ }
                }
              }
            }
          }, 500);
        }, 500);
      } catch {
        setTimeout(tryExpand, 200);
      }
    };
    setTimeout(tryExpand, 500);
  }, []);

  // ── Selection handler ───────────────────────────────────────────────────
  const onClientSelection = (e: CustomEvent<any>) => {
    const rows: any[] = e.detail || [];
    const selected = rows[0];
    if (selected?.code) setClientFilter(selected.code);
    else setClientFilter(null);
  };

  // ── Render ──────────────────────────────────────────────────────────────
  return (
    <div className="app">
      <header className="header">
        <h1>Acme Prime — Client Relationship Dashboard</h1>
        <p className="subtitle">
          Ignite UI for React · <strong>Tile Manager</strong> · <strong>Hierarchical Grid</strong> vs{' '}
          <strong>Data Grid</strong> · Material Dark
        </p>
      </header>

      {/* ── Tile Manager: 2-column, full-viewport layout ─────────────── */}
      <IgrTileManager className="tile-mgr" columnCount={2}>

        {/* ============================================================
            LEFT TILE — Hierarchical Grid (Prime Brokerage Book)

            Three levels via nested IgrRowIsland components:
              Root:       Client   (code, name, strategy, risk, AUM ...)
              RowIsland1: Account  (accountId, type, currency, cash ...)
              RowIsland2: Position (symbol, instrument, shares, price ...)
            ============================================================ */}
        <IgrTile colSpan={1} rowSpan={1}>
          <div className="tile-body">
            <div className="card-header">
              <h2>Prime Brokerage Book</h2>
              <span className="tag hier">Hierarchical Grid · drill-down</span>
            </div>
            <p className="hint">Expand a client → account → positions. Click a client to filter the blotter →</p>

            <div className="grid-wrap">
              <IgrHierarchicalGrid
                ref={hierGridRef}
                data={clients}
                primaryKey="code"
                autoGenerate={false}
                allowFiltering={true}
                rowSelection="single"
                onSelectedRowsChange={onClientSelection as any}
                height="100%"
                width="100%"
              >
                {/* ── Root columns: Client ─────────────────────────── */}
                <IgrColumn field="code"        header="Code"     dataType="string"   sortable={true} width="90px"  bodyTemplate={symbolTemplate as any} />
                <IgrColumn field="name"        header="Client"   dataType="string"   sortable={true} width="230px" resizable={true} />
                <IgrColumn field="strategy"    header="Strategy" dataType="string"   sortable={true} width="190px" resizable={true} />
                <IgrColumn field="riskProfile" header="Risk"     dataType="string"   sortable={true} width="130px" bodyTemplate={riskTemplate as any} />
                <IgrColumn field="aum"         header="AUM"      dataType="currency" sortable={true} width="150px" />
                <IgrColumn field="ytdReturn"   header="YTD %"    dataType="number"   sortable={true} width="100px" bodyTemplate={changeTemplate as any} />
                <IgrColumn field="pnl"         header="Day P&L"  dataType="currency" sortable={true} width="150px" bodyTemplate={pnlTemplate as any} />
                <IgrColumn field="status"      header="Status"   dataType="string"   sortable={true} width="110px" bodyTemplate={statusTemplate as any} />

                {/* ── Child RowIsland: Account ─────────────────────── */}
                <IgrRowIsland childDataKey="accounts" primaryKey="accountId" autoGenerate={false}>
                  <IgrColumn field="accountId"  header="Account"     dataType="string"   sortable={true} width="130px" bodyTemplate={symbolTemplate as any} />
                  <IgrColumn field="type"       header="Type"        dataType="string"   sortable={true} width="110px" />
                  <IgrColumn field="currency"   header="Ccy"         dataType="string"   sortable={true} width="80px" />
                  <IgrColumn field="cash"       header="Cash"        dataType="currency" sortable={true} width="140px" />
                  <IgrColumn field="marginUsed" header="Margin Used" dataType="currency" sortable={true} width="150px" />
                  <IgrColumn field="equity"     header="Equity"      dataType="currency" sortable={true} width="160px" />
                  <IgrColumn field="pnl"        header="Day P&L"     dataType="currency" sortable={true} width="150px" bodyTemplate={pnlTemplate as any} />

                  {/* ── Grandchild RowIsland: Position ─────────────── */}
                  <IgrRowIsland childDataKey="positions" primaryKey="symbol" autoGenerate={false}>
                    <IgrColumn field="symbol"      header="Symbol"       dataType="string"   sortable={true} width="100px" bodyTemplate={symbolTemplate as any} />
                    <IgrColumn field="instrument"  header="Instrument"   dataType="string"   sortable={true} width="200px" resizable={true} />
                    <IgrColumn field="sector"      header="Sector"       dataType="string"   sortable={true} width="130px" />
                    <IgrColumn field="shares"      header="Shares"       dataType="number"   sortable={true} width="110px" />
                    <IgrColumn field="price"       header="Price"        dataType="currency" sortable={true} width="120px" />
                    <IgrColumn field="avgCost"     header="Avg Cost"     dataType="currency" sortable={true} width="120px" />
                    <IgrColumn field="marketValue" header="Market Value" dataType="currency" sortable={true} width="150px" />
                    <IgrColumn field="pnl"         header="P&L"          dataType="currency" sortable={true} width="140px" bodyTemplate={pnlTemplate as any} />
                    <IgrColumn field="change"      header="Chg %"        dataType="number"   sortable={true} width="100px" bodyTemplate={changeTemplate as any} />
                  </IgrRowIsland>
                </IgrRowIsland>
              </IgrHierarchicalGrid>
            </div>
          </div>
        </IgrTile>

        {/* ============================================================
            RIGHT TILE — Data Grid (Trade Blotter)

            Flat grid with 2,500 virtualized rows. Filtered by clientFilter
            when a client is selected in the Hierarchical Grid.
            ============================================================ */}
        <IgrTile colSpan={1} rowSpan={1}>
          <div className="tile-body">
            <div className="card-header">
              <h2>
                Today's Trade Blotter
                {clientFilter && (
                  <span className="filter-chip">
                    {clientFilter} <button type="button" onClick={() => setClientFilter(null)}>×</button>
                  </span>
                )}
              </h2>
              <span className="tag flat">Data Grid · peer rows</span>
            </div>
            <p className="hint">{filteredTrades.length.toLocaleString()} trades · sort, filter, virtualize</p>

            <div className="grid-wrap">
              <IgrGrid
                data={filteredTrades}
                autoGenerate={false}
                allowFiltering={true}
                primaryKey="id"
                height="100%"
                width="100%"
              >
                <IgrColumn field="id"       header="#"        dataType="number"   width="70px" />
                <IgrColumn field="time"     header="Time"     dataType="time"     sortable={true} width="140px" />
                <IgrColumn field="client"   header="Client"   dataType="string"   sortable={true} width="100px" bodyTemplate={symbolTemplate as any} />
                <IgrColumn field="side"     header="Side"     dataType="string"   sortable={true} width="90px"  bodyTemplate={sideTemplate as any} />
                <IgrColumn field="symbol"   header="Symbol"   dataType="string"   sortable={true} width="110px" bodyTemplate={symbolTemplate as any} />
                <IgrColumn field="quantity" header="Qty"      dataType="number"   sortable={true} width="100px" />
                <IgrColumn field="price"    header="Price"    dataType="currency" sortable={true} width="110px" />
                <IgrColumn field="notional" header="Notional" dataType="currency" sortable={true} width="140px" />
                <IgrColumn field="change"   header="Chg %"    dataType="number"   sortable={true} width="110px" bodyTemplate={changeTemplate as any} />
                <IgrColumn field="trader"   header="Trader"   dataType="string"   sortable={true} resizable={true} />
                <IgrColumn field="venue"    header="Venue"    dataType="string"   sortable={true} width="100px" />
              </IgrGrid>
            </div>
          </div>
        </IgrTile>
      </IgrTileManager>
    </div>
  );
}

export default App;
