// ---------------------------------------------------------------------------
// Sample data for the dashboard.
//
//   • clients[]  — hierarchical: Client → Account[] → Position[]
//   • generateTrades() — flat trade blotter with randomized executions
//
// This data is generated once at module load and shared across the app.
// ---------------------------------------------------------------------------

import type { Client, Trade } from './types';

// ── Hierarchical: Prime Brokerage Clients ──────────────────────────────────

export const clients: Client[] = [
  {
    code: 'HRZN', name: 'Horizon Capital Partners', strategy: 'Long/Short Equity',
    riskProfile: 'Hedge', aum: 4_250_000_000, ytdReturn: 14.6, pnl: 18_420_000, status: 'Active',
    accounts: [
      {
        accountId: 'HRZN-001', type: 'Margin', currency: 'USD',
        cash: 42_300_000, marginUsed: 128_000_000, equity: 1_240_000_000, pnl: 6_820_000,
        positions: [
          { symbol: 'AAPL', instrument: 'Apple Inc.',     shares: 42_000, price: 189.23, avgCost: 165.40, marketValue:  7_947_660, pnl:  1_000_860, change: 2.1, sector: 'Tech' },
          { symbol: 'NVDA', instrument: 'NVIDIA Corp.',   shares: 18_500, price: 878.19, avgCost: 412.00, marketValue: 16_246_515, pnl:  8_624_515, change: 8.2, sector: 'Tech' },
          { symbol: 'MSFT', instrument: 'Microsoft',      shares: 22_000, price: 412.55, avgCost: 298.10, marketValue:  9_076_100, pnl:  2_517_900, change: 5.9, sector: 'Tech' },
        ],
      },
      {
        accountId: 'HRZN-002', type: 'Swap', currency: 'USD',
        cash: 18_900_000, marginUsed: 96_400_000, equity: 840_000_000, pnl: -1_240_000,
        positions: [
          { symbol: 'TSLA', instrument: 'Tesla Inc.',     shares: 12_400, price: 241.05, avgCost: 268.20, marketValue:  2_989_020, pnl:   -336_660, change: -3.4, sector: 'Auto' },
          { symbol: 'META', instrument: 'Meta Platforms', shares:  6_800, price: 488.14, avgCost: 412.50, marketValue:  3_319_352, pnl:    514_352, change:  1.7, sector: 'Tech' },
        ],
      },
    ],
  },
  {
    code: 'MRDN', name: 'Meridian Wealth Advisors', strategy: 'Multi-Asset Balanced',
    riskProfile: 'Balanced', aum: 1_820_000_000, ytdReturn: 8.2, pnl: 4_210_000, status: 'Active',
    accounts: [
      {
        accountId: 'MRDN-001', type: 'Custody', currency: 'USD',
        cash: 28_500_000, marginUsed: 0, equity: 620_000_000, pnl: 1_840_000,
        positions: [
          { symbol: 'JPM', instrument: 'JPMorgan Chase',   shares: 18_200, price: 198.42, avgCost: 162.80, marketValue: 3_611_244, pnl: 648_284, change: 1.2, sector: 'Financials' },
          { symbol: 'LLY', instrument: 'Eli Lilly',        shares:  4_100, price: 768.31, avgCost: 612.90, marketValue: 3_150_071, pnl: 637_171, change: 2.8, sector: 'Healthcare' },
          { symbol: 'LQD', instrument: 'IG Corp Bond ETF', shares: 24_000, price: 108.94, avgCost: 104.20, marketValue: 2_614_560, pnl: 113_760, change: 0.8, sector: 'Fixed Income' },
        ],
      },
      {
        accountId: 'MRDN-002', type: 'Cash', currency: 'EUR',
        cash: 14_200_000, marginUsed: 0, equity: 310_000_000, pnl: 420_000,
        positions: [
          { symbol: 'SAP',  instrument: 'SAP SE',       shares: 8_400, price: 182.60, avgCost: 148.20, marketValue: 1_533_840, pnl: 288_960, change: 1.1, sector: 'Tech' },
          { symbol: 'ASML', instrument: 'ASML Holding', shares:   900, price: 912.40, avgCost: 648.00, marketValue:   821_160, pnl: 237_960, change: 4.3, sector: 'Tech' },
        ],
      },
    ],
  },
  {
    code: 'BLKR', name: 'Blackrock Arbitrage Fund', strategy: 'Stat-Arb / Market Neutral',
    riskProfile: 'Hedge', aum: 2_940_000_000, ytdReturn: 11.1, pnl: 9_820_000, status: 'Active',
    accounts: [
      {
        accountId: 'BLKR-001', type: 'Margin', currency: 'USD',
        cash: 62_400_000, marginUsed: 214_000_000, equity: 1_420_000_000, pnl: 4_120_000,
        positions: [
          { symbol: 'GS',  instrument: 'Goldman Sachs', shares:  6_100, price: 442.18, avgCost: 358.40, marketValue: 2_697_298, pnl: 511_198, change:  1.2, sector: 'Financials' },
          { symbol: 'UNH', instrument: 'UnitedHealth',  shares:  3_200, price: 512.84, avgCost: 478.20, marketValue: 1_641_088, pnl: 110_848, change:  3.1, sector: 'Healthcare' },
          { symbol: 'GLD', instrument: 'Gold ETF',      shares: 12_800, price: 214.66, avgCost: 186.40, marketValue: 2_747_648, pnl: 361_728, change: -0.4, sector: 'Commodities' },
        ],
      },
    ],
  },
  {
    code: 'NVST', name: 'Novest Pension Trust', strategy: 'Liability-Driven',
    riskProfile: 'Conservative', aum: 6_120_000_000, ytdReturn: 4.8, pnl: 2_140_000, status: 'Review',
    accounts: [
      {
        accountId: 'NVST-001', type: 'Custody', currency: 'USD',
        cash: 184_000_000, marginUsed: 0, equity: 2_980_000_000, pnl: 1_840_000,
        positions: [
          { symbol: 'UST10', instrument: '10Y Treasury', shares: 180_000, price: 98.42, avgCost: 97.80, marketValue: 17_715_600, pnl:  111_600, change:  0.8, sector: 'Rates' },
          { symbol: 'UST2',  instrument: '2Y Treasury',  shares: 120_000, price: 99.87, avgCost: 99.55, marketValue: 11_984_400, pnl:   38_400, change:  0.8, sector: 'Rates' },
          { symbol: 'VNQ',   instrument: 'REIT ETF',     shares:  28_000, price: 86.12, avgCost: 92.40, marketValue:  2_411_360, pnl: -175_840, change: -1.2, sector: 'Real Estate' },
        ],
      },
      {
        accountId: 'NVST-002', type: 'Custody', currency: 'GBP',
        cash: 42_800_000, marginUsed: 0, equity: 680_000_000, pnl: 300_000,
        positions: [
          { symbol: 'GILT', instrument: 'UK 10Y Gilt', shares: 92_000, price: 96.12, avgCost: 95.40, marketValue: 8_843_040, pnl: 66_240, change: 0.5, sector: 'Rates' },
        ],
      },
    ],
  },
  {
    code: 'SMRA', name: 'Samara Family Office', strategy: 'Private Wealth',
    riskProfile: 'Aggressive', aum: 740_000_000, ytdReturn: 21.4, pnl: 6_820_000, status: 'Active',
    accounts: [
      {
        accountId: 'SMRA-001', type: 'Margin', currency: 'USD',
        cash: 12_400_000, marginUsed: 48_200_000, equity: 420_000_000, pnl: 3_620_000,
        positions: [
          { symbol: 'NVDA', instrument: 'NVIDIA Corp.', shares: 4_800, price: 878.19, avgCost: 312.00, marketValue: 4_215_312, pnl: 2_717_712, change: 8.2, sector: 'Tech' },
          { symbol: 'AAPL', instrument: 'Apple Inc.',   shares: 8_200, price: 189.23, avgCost: 148.40, marketValue: 1_551_686, pnl:   334_806, change: 2.1, sector: 'Tech' },
        ],
      },
    ],
  },
  {
    code: 'AXON', name: 'Axon Macro Strategy', strategy: 'Global Macro',
    riskProfile: 'Hedge', aum: 3_180_000_000, ytdReturn: 16.8, pnl: 12_640_000, status: 'Active',
    accounts: [
      {
        accountId: 'AXON-001', type: 'Margin', currency: 'USD',
        cash: 54_000_000, marginUsed: 186_000_000, equity: 1_680_000_000, pnl: 8_240_000,
        positions: [
          { symbol: 'SPY',  instrument: 'S&P 500 ETF',       shares: 32_000, price: 512.40, avgCost: 462.10, marketValue: 16_396_800, pnl: 1_609_600, change: 1.4, sector: 'Index' },
          { symbol: 'TLT',  instrument: '20Y+ Treasury ETF', shares: 48_000, price: 92.18,  avgCost: 88.40,  marketValue:  4_424_640, pnl:   181_440, change: 0.6, sector: 'Rates' },
        ],
      },
      {
        accountId: 'AXON-002', type: 'Swap', currency: 'EUR',
        cash: 22_400_000, marginUsed: 74_000_000, equity: 520_000_000, pnl: -1_820_000,
        positions: [
          { symbol: 'EWG', instrument: 'iShares Germany', shares: 14_200, price: 28.94, avgCost: 31.20, marketValue: 410_948, pnl: -32_092, change: -1.8, sector: 'Index' },
        ],
      },
    ],
  },
  {
    code: 'PLRS', name: 'Polaris Endowment Fund', strategy: 'Endowment Model',
    riskProfile: 'Balanced', aum: 2_460_000_000, ytdReturn: 7.4, pnl: 3_680_000, status: 'Active',
    accounts: [
      {
        accountId: 'PLRS-001', type: 'Custody', currency: 'USD',
        cash: 82_000_000, marginUsed: 0, equity: 1_240_000_000, pnl: 2_120_000,
        positions: [
          { symbol: 'VTI',  instrument: 'Total Stock Market', shares: 28_000, price: 248.62, avgCost: 218.40, marketValue: 6_961_360, pnl: 846_160, change: 1.1, sector: 'Index' },
          { symbol: 'BND',  instrument: 'Total Bond ETF',     shares: 42_000, price: 72.84,  avgCost: 71.20,  marketValue: 3_059_280, pnl:  68_880, change: 0.3, sector: 'Fixed Income' },
          { symbol: 'VEA',  instrument: 'Intl Developed ETF', shares: 36_000, price: 48.92,  avgCost: 44.80,  marketValue: 1_761_120, pnl: 148_320, change: 0.8, sector: 'Index' },
        ],
      },
    ],
  },
  {
    code: 'CTDL', name: 'Citadel Quant Alpha', strategy: 'Quantitative Equity',
    riskProfile: 'Hedge', aum: 8_420_000_000, ytdReturn: 19.2, pnl: 28_400_000, status: 'Active',
    accounts: [
      {
        accountId: 'CTDL-001', type: 'Margin', currency: 'USD',
        cash: 124_000_000, marginUsed: 482_000_000, equity: 4_200_000_000, pnl: 16_800_000,
        positions: [
          { symbol: 'AMZN', instrument: 'Amazon.com',    shares: 14_200, price: 186.42, avgCost: 148.20, marketValue: 2_647_164, pnl:   542_724, change: 3.4, sector: 'Tech' },
          { symbol: 'GOOG', instrument: 'Alphabet Inc.', shares: 18_400, price: 172.18, avgCost: 138.60, marketValue: 3_168_112, pnl:   617_872, change: 2.6, sector: 'Tech' },
          { symbol: 'AMD',  instrument: 'Advanced Micro', shares: 22_000, price: 164.28, avgCost: 112.40, marketValue: 3_614_160, pnl: 1_141_360, change: 6.8, sector: 'Tech' },
        ],
      },
      {
        accountId: 'CTDL-002', type: 'Margin', currency: 'USD',
        cash: 86_000_000, marginUsed: 318_000_000, equity: 2_800_000_000, pnl: -2_400_000,
        positions: [
          { symbol: 'XOM', instrument: 'Exxon Mobil',  shares: 16_800, price: 108.42, avgCost: 114.20, marketValue: 1_821_456, pnl:  -97_104, change: -1.2, sector: 'Energy' },
          { symbol: 'CVX', instrument: 'Chevron Corp.', shares: 12_400, price: 152.84, avgCost: 162.40, marketValue: 1_895_216, pnl: -118_544, change: -0.8, sector: 'Energy' },
        ],
      },
    ],
  },
  {
    code: 'VNTR', name: 'Venture Bay Capital', strategy: 'Growth Equity',
    riskProfile: 'Aggressive', aum: 1_280_000_000, ytdReturn: 28.6, pnl: 8_920_000, status: 'Active',
    accounts: [
      {
        accountId: 'VNTR-001', type: 'Margin', currency: 'USD',
        cash: 18_600_000, marginUsed: 62_000_000, equity: 640_000_000, pnl: 5_420_000,
        positions: [
          { symbol: 'PLTR', instrument: 'Palantir Tech', shares: 48_000, price: 24.82,  avgCost: 14.60,  marketValue: 1_191_360, pnl: 490_560, change: 4.2, sector: 'Tech' },
          { symbol: 'SNOW', instrument: 'Snowflake Inc.', shares:  6_200, price: 168.44, avgCost: 142.80, marketValue: 1_044_328, pnl: 158_968, change: 3.8, sector: 'Tech' },
          { symbol: 'CRWD', instrument: 'CrowdStrike',   shares:  4_800, price: 312.18, avgCost: 248.40, marketValue: 1_498_464, pnl: 306_144, change: 5.1, sector: 'Tech' },
        ],
      },
    ],
  },
  {
    code: 'SVRN', name: 'Sovereign Asia Fund', strategy: 'Asia Pacific Equity',
    riskProfile: 'Balanced', aum: 1_960_000_000, ytdReturn: 6.4, pnl: 1_840_000, status: 'Active',
    accounts: [
      {
        accountId: 'SVRN-001', type: 'Custody', currency: 'JPY',
        cash: 2_800_000_000, marginUsed: 0, equity: 82_000_000_000, pnl: 420_000_000,
        positions: [
          { symbol: 'TSM',  instrument: 'Taiwan Semi',   shares: 12_400, price: 142.86, avgCost: 118.20, marketValue: 1_771_464, pnl:  305_784, change:  2.4, sector: 'Tech' },
          { symbol: 'BABA', instrument: 'Alibaba Group', shares: 18_600, price: 82.14,  avgCost: 94.60,  marketValue: 1_527_804, pnl: -231_756, change: -2.1, sector: 'Tech' },
        ],
      },
      {
        accountId: 'SVRN-002', type: 'Cash', currency: 'USD',
        cash: 24_000_000, marginUsed: 0, equity: 380_000_000, pnl: 620_000,
        positions: [
          { symbol: 'EWJ', instrument: 'iShares Japan', shares: 32_000, price: 68.42, avgCost: 62.80, marketValue: 2_189_440, pnl: 179_840, change: 0.9, sector: 'Index' },
        ],
      },
    ],
  },
  {
    code: 'TRST', name: 'Trustmark Insurance Corp', strategy: 'Insurance Portfolio',
    riskProfile: 'Conservative', aum: 4_860_000_000, ytdReturn: 3.8, pnl: 1_420_000, status: 'Active',
    accounts: [
      {
        accountId: 'TRST-001', type: 'Custody', currency: 'USD',
        cash: 242_000_000, marginUsed: 0, equity: 3_200_000_000, pnl: 840_000,
        positions: [
          { symbol: 'AGG',  instrument: 'Aggregate Bond ETF',  shares: 84_000, price: 98.62, avgCost: 97.40, marketValue: 8_284_080, pnl: 102_480, change: 0.4, sector: 'Fixed Income' },
          { symbol: 'MBB',  instrument: 'Mortgage-Backed ETF', shares: 62_000, price: 94.18, avgCost: 93.60, marketValue: 5_839_160, pnl:  35_960, change: 0.2, sector: 'Fixed Income' },
          { symbol: 'VCSH', instrument: 'Short-Term Corp',     shares: 48_000, price: 78.44, avgCost: 77.90, marketValue: 3_765_120, pnl:  25_920, change: 0.1, sector: 'Fixed Income' },
        ],
      },
    ],
  },
  {
    code: 'DRGN', name: 'Dragon Gate Partners', strategy: 'Event-Driven',
    riskProfile: 'Hedge', aum: 2_140_000_000, ytdReturn: 12.4, pnl: 6_480_000, status: 'Review',
    accounts: [
      {
        accountId: 'DRGN-001', type: 'Margin', currency: 'USD',
        cash: 38_000_000, marginUsed: 142_000_000, equity: 1_080_000_000, pnl: 4_240_000,
        positions: [
          { symbol: 'AVGO', instrument: 'Broadcom Inc.',   shares: 4_200, price: 1_284.62, avgCost: 982.40, marketValue: 5_395_404, pnl: 1_269_324, change: 4.6, sector: 'Tech' },
          { symbol: 'CRM',  instrument: 'Salesforce Inc.', shares: 8_600, price: 268.42,   avgCost: 228.80, marketValue: 2_308_412, pnl:   340_732, change: 2.2, sector: 'Tech' },
        ],
      },
      {
        accountId: 'DRGN-002', type: 'Swap', currency: 'USD',
        cash: 14_200_000, marginUsed: 86_000_000, equity: 620_000_000, pnl: -1_280_000,
        positions: [
          { symbol: 'PFE', instrument: 'Pfizer Inc.', shares: 42_000, price: 28.14, avgCost: 34.60, marketValue: 1_181_880, pnl: -271_320, change: -3.2, sector: 'Healthcare' },
        ],
      },
    ],
  },
  {
    code: 'ELCN', name: 'Elecon Fixed Income LP', strategy: 'Credit Relative Value',
    riskProfile: 'Conservative', aum: 3_640_000_000, ytdReturn: 5.2, pnl: 2_860_000, status: 'Active',
    accounts: [
      {
        accountId: 'ELCN-001', type: 'Custody', currency: 'USD',
        cash: 148_000_000, marginUsed: 0, equity: 2_420_000_000, pnl: 1_640_000,
        positions: [
          { symbol: 'HYG', instrument: 'High Yield Corp ETF', shares: 68_000, price: 76.42,  avgCost: 74.80,  marketValue: 5_196_560, pnl: 110_160, change: 0.6, sector: 'Fixed Income' },
          { symbol: 'EMB', instrument: 'EM Bond ETF',          shares: 42_000, price: 86.28,  avgCost: 84.60,  marketValue: 3_623_760, pnl:  70_560, change: 0.4, sector: 'Fixed Income' },
          { symbol: 'TIP', instrument: 'TIPS Bond ETF',        shares: 54_000, price: 108.14, avgCost: 106.80, marketValue: 5_839_560, pnl:  72_360, change: 0.3, sector: 'Fixed Income' },
        ],
      },
    ],
  },
  {
    code: 'PHNX', name: 'Phoenix Multi-Strat', strategy: 'Multi-Strategy',
    riskProfile: 'Hedge', aum: 5_280_000_000, ytdReturn: 13.6, pnl: 14_200_000, status: 'Active',
    accounts: [
      {
        accountId: 'PHNX-001', type: 'Margin', currency: 'USD',
        cash: 92_000_000, marginUsed: 324_000_000, equity: 2_640_000_000, pnl: 8_420_000,
        positions: [
          { symbol: 'NFLX', instrument: 'Netflix Inc.', shares:  6_400, price: 628.42, avgCost: 482.60, marketValue: 4_021_888, pnl: 933_248, change: 3.2, sector: 'Tech' },
          { symbol: 'V',    instrument: 'Visa Inc.',     shares: 12_800, price: 284.18, avgCost: 248.40, marketValue: 3_637_504, pnl: 457_984, change: 1.4, sector: 'Financials' },
          { symbol: 'MA',   instrument: 'Mastercard',    shares:  8_200, price: 462.84, avgCost: 398.20, marketValue: 3_795_288, pnl: 530_048, change: 1.8, sector: 'Financials' },
        ],
      },
      {
        accountId: 'PHNX-002', type: 'Cash', currency: 'GBP',
        cash: 32_000_000, marginUsed: 0, equity: 480_000_000, pnl: 1_240_000,
        positions: [
          { symbol: 'SHEL', instrument: 'Shell PLC',   shares: 24_000, price: 64.82, avgCost: 58.40, marketValue: 1_555_680, pnl: 154_080, change: 0.6, sector: 'Energy' },
          { symbol: 'AZN',  instrument: 'AstraZeneca', shares:  4_600, price: 68.94, avgCost: 62.80, marketValue:   317_124, pnl:  28_244, change: 1.2, sector: 'Healthcare' },
        ],
      },
    ],
  },
  {
    code: 'RDGR', name: 'Ridgecrest Capital', strategy: 'Distressed Debt',
    riskProfile: 'Aggressive', aum: 1_480_000_000, ytdReturn: 18.4, pnl: 5_620_000, status: 'Restricted',
    accounts: [
      {
        accountId: 'RDGR-001', type: 'Margin', currency: 'USD',
        cash: 28_000_000, marginUsed: 96_000_000, equity: 740_000_000, pnl: 3_840_000,
        positions: [
          { symbol: 'COIN', instrument: 'Coinbase Global', shares: 12_400, price: 214.82, avgCost: 148.60, marketValue: 2_663_768, pnl: 821_128, change: 7.4, sector: 'Financials' },
          { symbol: 'SQ',   instrument: 'Block Inc.',      shares: 18_200, price: 72.44,  avgCost: 62.80,  marketValue: 1_318_408, pnl: 175_448, change: 4.2, sector: 'Financials' },
        ],
      },
    ],
  },
  {
    code: 'ATLR', name: 'Atelier Wealth Geneva', strategy: 'European Equity',
    riskProfile: 'Balanced', aum: 920_000_000, ytdReturn: 9.8, pnl: 2_140_000, status: 'Active',
    accounts: [
      {
        accountId: 'ATLR-001', type: 'Custody', currency: 'EUR',
        cash: 18_400_000, marginUsed: 0, equity: 460_000_000, pnl: 1_280_000,
        positions: [
          { symbol: 'LVMH', instrument: 'LVMH Moët',   shares: 2_400, price: 842.60, avgCost: 762.40, marketValue: 2_022_240, pnl: 192_480, change: 1.6, sector: 'Consumer' },
          { symbol: 'NOVO', instrument: 'Novo Nordisk', shares: 6_800, price: 124.82, avgCost: 98.40,  marketValue:   848_776, pnl: 179_576, change: 3.4, sector: 'Healthcare' },
          { symbol: 'SIE',  instrument: 'Siemens AG',  shares: 4_200, price: 188.42, avgCost: 164.80, marketValue:   791_364, pnl:  99_204, change: 0.8, sector: 'Industrials' },
        ],
      },
    ],
  },
];

// ── Flat: Trade Blotter Generator ──────────────────────────────────────────

const CLIENT_CODES = clients.map((c) => c.code);
const SYMBOLS = ['AAPL', 'MSFT', 'NVDA', 'JPM', 'GS', 'UNH', 'LLY', 'GLD', 'VNQ', 'LQD', 'UST10', 'UST2', 'TSLA', 'META', 'SAP', 'ASML', 'GILT'];
const TRADERS = ['J. Berenson', 'A. Liu', 'M. Patel', 'K. Okafor', 'R. Silva'];
const VENUES  = ['NYSE', 'NASDAQ', 'ARCA', 'IEX', 'BATS', 'LSE', 'XETRA'];

function generateTrades(n: number): Trade[] {
  const out: Trade[] = [];
  const start = new Date();
  start.setHours(9, 30, 0, 0);
  for (let i = 0; i < n; i++) {
    const symbol = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
    const quantity = Math.floor(Math.random() * 900) + 100;
    const price = Math.round((20 + Math.random() * 480) * 100) / 100;
    const time = new Date(start.getTime() + i * 12_000 + Math.random() * 8_000);
    out.push({
      id: i + 1,
      time,
      client: CLIENT_CODES[Math.floor(Math.random() * CLIENT_CODES.length)],
      side: Math.random() > 0.5 ? 'BUY' : 'SELL',
      symbol,
      quantity,
      price,
      notional: Math.round(quantity * price * 100) / 100,
      change: Math.round((Math.random() * 10 - 5) * 100) / 100,
      trader: TRADERS[Math.floor(Math.random() * TRADERS.length)],
      venue: VENUES[Math.floor(Math.random() * VENUES.length)],
    });
  }
  return out;
}

/** Pre-generated blotter — created once at module load. */
export const ALL_TRADES = generateTrades(2500);
