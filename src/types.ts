// ---------------------------------------------------------------------------
// Domain types for the Prime Brokerage hierarchical data model.
//
//   Client  →  Account  →  Position
//
// Each level has a distinct schema, which is why the Hierarchical Grid
// (with IgrRowIsland) is a better fit than a Tree Grid here.
// ---------------------------------------------------------------------------

/** Leaf-level: an individual security held inside an account. */
export type Position = {
  symbol: string;
  instrument: string;
  shares: number;
  price: number;
  avgCost: number;
  marketValue: number;
  pnl: number;
  change: number;       // daily % change
  sector: string;
};

/** Mid-level: a single trading / custody account belonging to a client. */
export type Account = {
  accountId: string;
  type: 'Margin' | 'Cash' | 'Custody' | 'Swap';
  currency: 'USD' | 'EUR' | 'GBP' | 'JPY';
  cash: number;
  marginUsed: number;
  equity: number;
  pnl: number;
  positions: Position[];
};

/** Root-level: an institutional client of the prime brokerage. */
export type Client = {
  code: string;
  name: string;
  strategy: string;
  riskProfile: 'Conservative' | 'Balanced' | 'Aggressive' | 'Hedge';
  aum: number;
  ytdReturn: number;
  pnl: number;
  status: 'Active' | 'Review' | 'Restricted';
  accounts: Account[];
};

/** A single execution in the trade blotter (flat grid). */
export type Trade = {
  id: number;
  time: Date;
  client: string;
  side: 'BUY' | 'SELL';
  symbol: string;
  quantity: number;
  price: number;
  notional: number;
  change: number;
  trader: string;
  venue: string;
};
