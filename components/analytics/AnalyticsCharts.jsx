'use client';
// components/analytics/AnalyticsCharts.jsx
import { useEffect, useRef } from 'react';
import { inr } from '@/lib/utils';

const MONTHS  = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const PALETTE = ['#C8571B','#E8A87C','#2D6A4F','#1877F2','#7C3AED','#E91E63','#FF9800','#00BCD4'];

export default function AnalyticsCharts({ history, tenants }) {
  const barRef    = useRef(null);
  const donutRef  = useRef(null);
  const barChart  = useRef(null);
  const donutChart= useRef(null);

  useEffect(() => {
    import('chart.js/auto').then(({ default: Chart }) => {
      // ── Monthly bar chart ──
      const monthly = MONTHS.map((_, mi) =>
        history.filter(h => new Date(h.createdAt).getMonth() === mi)
               .reduce((s, h) => s + (h.total || 0), 0)
      );
      const maxVal = Math.max(...monthly);

      if (barChart.current)  barChart.current.destroy();
      if (barRef.current) {
        barChart.current = new Chart(barRef.current, {
          type: 'bar',
          data: {
            labels: MONTHS,
            datasets: [{
              label: 'Income (₹)',
              data: monthly,
              backgroundColor: monthly.map(v => v === maxVal && maxVal > 0 ? '#C8571B' : 'rgba(200,87,27,0.55)'),
              borderRadius: 5,
              borderSkipped: false,
            }],
          },
          options: {
            responsive: true,
            plugins: {
              legend: { display: false },
              tooltip: { callbacks: { label: ctx => ' ' + inr(ctx.raw) } },
            },
            scales: {
              y: { ticks: { callback: v => '₹' + v.toLocaleString('en-IN'), font: { size: 11 } }, grid: { color: 'rgba(0,0,0,0.04)' } },
              x: { grid: { display: false }, ticks: { font: { size: 11 } } },
            },
          },
        });
      }

      // ── Tenant donut chart ──
      const tIncome = tenants.map(t => history.filter(h => h.tenantId === t._id).reduce((s, h) => s + (h.total || 0), 0));

      if (donutChart.current) donutChart.current.destroy();
      if (donutRef.current) {
        donutChart.current = new Chart(donutRef.current, {
          type: 'doughnut',
          data: {
            labels: tenants.map(t => t.name),
            datasets: [{
              data: tIncome,
              backgroundColor: PALETTE,
              borderWidth: 2,
              borderColor: '#FDFAF4',
            }],
          },
          options: {
            responsive: true,
            cutout: '60%',
            plugins: {
              legend: { position: 'bottom', labels: { font: { size: 12 }, padding: 14 } },
              tooltip: { callbacks: { label: ctx => ` ${ctx.label}: ${inr(ctx.raw)}` } },
            },
          },
        });
      }
    });

    return () => {
      barChart.current?.destroy();
      donutChart.current?.destroy();
    };
  }, [history, tenants]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
      <div className="bg-[#FDFAF4] border border-[#D4CEC2] rounded-xl p-6">
        <div className="font-semibold text-[15px] text-[#1A1611] mb-4">📈 Monthly Income Overview</div>
        <canvas ref={barRef} height={220} />
      </div>
      <div className="bg-[#FDFAF4] border border-[#D4CEC2] rounded-xl p-6">
        <div className="font-semibold text-[15px] text-[#1A1611] mb-4">🥧 Income by Tenant</div>
        <canvas ref={donutRef} height={220} />
      </div>
    </div>
  );
}
