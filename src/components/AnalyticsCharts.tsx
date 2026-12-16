import React, { useState } from 'react';
import { TrendingUp, Shield, DollarSign, Award } from 'lucide-react';

interface AnalyticsChartsProps {
  queryTopic?: string;
}

export const AnalyticsCharts: React.FC<AnalyticsChartsProps> = ({ queryTopic }) => {
  // Simulator state for GC Works Federal & Civil Bid Win-Rate & Estimating ROI Simulator
  const [monthlyBidsTracked, setMonthlyBidsTracked] = useState<number>(24);
  const [avgContractValueM, setAvgContractValueM] = useState<number>(4.2);
  const [hoursSavedPerBid, setHoursSavedPerBid] = useState<number>(45);
  const [winRateLiftPct, setWinRateLiftPct] = useState<number>(18);

  // Calculations for GC Works Bid ROI Simulator
  const annualBids = monthlyBidsTracked * 12;
  const baselineWinRate = 0.15; // 15% baseline
  const effectiveWinRate = baselineWinRate * (1 + winRateLiftPct / 100);
  const additionalWinsAnnual = Math.round(annualBids * (effectiveWinRate - baselineWinRate));
  const annualRevenueWonM = additionalWinsAnnual * avgContractValueM;
  const annualLaborSavingsK = (annualBids * hoursSavedPerBid * 85) / 1000; // $85/hr engineering rate

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: '100%', marginTop: '1.5rem' }}>
      <div style={{ textAlign: 'center', marginBottom: '-0.5rem' }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
          <TrendingUp size={22} color="#22d3ee" /> GC Works Federal Bid Win-Rate, Estimating ROI & Benchmark Matrix
        </h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Interactive simulation of 8(a)/HUBZone contract revenue impact, estimating labor savings, and performance benchmarking vs. legacy platforms.
          {queryTopic ? <span style={{ display: 'block', marginTop: '0.3rem', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#22d3ee' }}>Active Focus: "{queryTopic}"</span> : null}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
        
        {/* Chart 1: GC Works 8(a) & HUBZone Annual Contract Revenue Trajectory */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Award size={16} color="#c084fc" /> Annual Federal & State Civil Contract Revenue Won ($M)
            </h3>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(192, 132, 252, 0.1)', color: '#c084fc', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
              8(a) / HUBZone Growth
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Projected civil and asphalt paving contract revenue scaling from $12.4M in 2026 to $84.5M by 2031 across NPS, US DOT, FHWA, USAF, USCG, EPA, Miami-Dade, and FDOT.
          </p>
          
          <div style={{ height: '200px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '10px', padding: '1rem 0 0 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
            {[
              { year: '2026', revenue: 12.4 },
              { year: '2027', revenue: 24.8 },
              { year: '2028', revenue: 41.2 },
              { year: '2029', revenue: 58.0 },
              { year: '2030', revenue: 71.5 },
              { year: '2031', revenue: 84.5 },
            ].map((d, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end', gap: '6px' }}>
                <div style={{ width: '100%', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', height: '140px' }}>
                  <div
                    title={`Revenue: $${d.revenue}M`}
                    style={{
                      width: '22px',
                      height: `${(d.revenue / 90) * 100}%`,
                      background: 'linear-gradient(180deg, #c084fc, #7e22ce)',
                      borderRadius: '6px 6px 0 0',
                    }}
                  />
                </div>
                <span style={{ fontSize: '0.7rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>{d.year}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: '#c084fc' }}>
            <span>● GC Works Contract Revenue Won ($M)</span>
          </div>
        </div>

        {/* Chart 2: Benchmark Comparison vs Procore, BuildingConnected & Deltek GovWin */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Shield size={16} color="#22d3ee" /> Platform Benchmark & Retrieval Latency (ms)
            </h3>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(34, 211, 238, 0.1)', color: '#22d3ee', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
              14ms Cached Lookup
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Comparing GC Works' in-memory contiguous embedding cache (14ms) against manual spreadsheet tracking and legacy platforms.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginTop: '0.5rem' }}>
            {[
              { name: 'Manual Spreadsheet Tracking', latency: 3600, label: '3,600 ms (Slow)', color: '#f43f5e' },
              { name: 'Deltek GovWin', latency: 1850, label: '1,850 ms', color: '#fbbf24' },
              { name: 'BuildingConnected', latency: 1200, label: '1,200 ms', color: '#c084fc' },
              { name: 'Procore', latency: 850, label: '850 ms', color: '#34d399' },
              { name: 'GC Works Co-Pilot (Cached)', latency: 14, label: '14 ms (Instant)', color: '#22d3ee' },
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                  <span style={{ fontWeight: 600, color: '#fff' }}>{item.name}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: item.color, fontWeight: 700 }}>
                    {item.label}
                  </span>
                </div>
                <div style={{ width: '100%', height: '10px', background: 'rgba(255,255,255,0.06)', borderRadius: '5px', overflow: 'hidden' }}>
                  <div style={{ width: `${Math.max(5, Math.min(100, (item.latency / 2000) * 100))}%`, height: '100%', background: item.color, borderRadius: '5px' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart 3: Interactive Bid Win-Rate & Estimating ROI Simulator */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderRadius: '16px', gridColumn: 'span 1' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', margin: 0, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <DollarSign size={16} color="#fbbf24" /> Bid Win-Rate & Estimating ROI Simulator
            </h3>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(251, 191, 36, 0.1)', color: '#fbbf24', padding: '0.2rem 0.5rem', borderRadius: '6px' }}>
              Live Model
            </span>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
            Adjust parameters below to model annual contract revenue won and estimating cost savings.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', background: 'rgba(10,11,16,0.5)', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Monthly Bids Tracked</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#22d3ee' }}>{monthlyBidsTracked} bids/mo</span>
              </div>
              <input
                type="range"
                min="5"
                max="100"
                step="1"
                value={monthlyBidsTracked}
                onChange={(e) => setMonthlyBidsTracked(parseInt(e.target.value))}
                style={{ accentColor: '#22d3ee' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Average Contract Value ($M)</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#c084fc' }}>${avgContractValueM.toFixed(1)}M</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="25.0"
                step="0.5"
                value={avgContractValueM}
                onChange={(e) => setAvgContractValueM(parseFloat(e.target.value))}
                style={{ accentColor: '#c084fc' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Hours Saved / Bid</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#34d399' }}>{hoursSavedPerBid} hrs</span>
              </div>
              <input
                type="range"
                min="10"
                max="120"
                step="5"
                value={hoursSavedPerBid}
                onChange={(e) => setHoursSavedPerBid(parseInt(e.target.value))}
                style={{ accentColor: '#34d399' }}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Bid Win-Rate Lift (%)</span>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#fbbf24' }}>+{winRateLiftPct}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="40"
                step="1"
                value={winRateLiftPct}
                onChange={(e) => setWinRateLiftPct(parseInt(e.target.value))}
                style={{ accentColor: '#fbbf24' }}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.75rem', textAlign: 'center' }}>
            <div style={{ background: 'rgba(34, 211, 238, 0.08)', border: '1px solid rgba(34, 211, 238, 0.3)', padding: '0.75rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>ADDITIONAL WINS</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#22d3ee', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>{additionalWinsAnnual} contracts</div>
            </div>

            <div style={{ background: 'rgba(192, 132, 252, 0.08)', border: '1px solid rgba(192, 132, 252, 0.3)', padding: '0.75rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>ANNUAL REVENUE WON</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#c084fc', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>${annualRevenueWonM.toFixed(1)}M</div>
            </div>

            <div style={{ background: 'rgba(52, 211, 153, 0.08)', border: '1px solid rgba(52, 211, 153, 0.3)', padding: '0.75rem', borderRadius: '10px' }}>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>ESTIMATING SAVINGS</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#34d399', fontFamily: 'var(--font-mono)', marginTop: '0.2rem' }}>${annualLaborSavingsK.toFixed(0)}k/yr</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
