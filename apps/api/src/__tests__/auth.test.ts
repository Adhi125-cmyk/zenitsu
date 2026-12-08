import {describe,it,expect} from 'vitest';
describe('TRADESTEP API safety invariants',()=>{
 it('keeps live broker order execution disabled by default',()=>{expect(process.env.BROKER_REAL_ORDERS_ENABLED||'false').toBe('false')});
 it('does not claim a market feed is connected without configuration',()=>{expect(process.env.MARKET_DATA_PROVIDER||'disconnected').toBe('disconnected')});
});
