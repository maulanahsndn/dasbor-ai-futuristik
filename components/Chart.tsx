import React, { useEffect, useRef } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import type { ChartData } from '../types';
import gsap from 'gsap';

/** Custom Tooltip Cinematic */
const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div
        className="bg-slate-900/80 backdrop-blur-md border border-[var(--color-accent-hex)] p-4 rounded-xl shadow-xl 
        animate-[pulse_2s_infinite] transition-all duration-300"
      >
        <p className="text-[var(--color-accent-hex)] font-bold text-sm">{`Time: ${label}`}</p>
        <p className="text-[var(--color-accent-hex)] text-xs">{`Metric A: ${payload[0].value}`}</p>
        <p className="text-[var(--color-accent-secondary-hex)] text-xs">{`Metric B: ${payload[1].value}`}</p>
      </div>
    );
  }
  return null;
};

interface ChartProps {
  data: ChartData[];
}

const Chart: React.FC<ChartProps> = ({ data }) => {
  const chartRef = useRef<HTMLDivElement>(null);

  /** GSAP Fade-In + Parallax */
  useEffect(() => {
    if (chartRef.current) {
      gsap.fromTo(
        chartRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' }
      );
    }
  }, []);

  return (
    <div
      ref={chartRef}
      className="relative w-full h-80 glass-card hover:shadow-[0_0_30px_rgba(0,255,170,0.4)] transition-shadow"
    >
      {/* Background Grid Cinematic */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(0,255,170,0.05),transparent_70%)]" />

      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{
            top: 20,
            right: 30,
            left: 0,
            bottom: 5,
          }}
        >
          <CartesianGrid
            strokeDasharray="4 4"
            stroke="rgba(148, 163, 184, 0.3)"
            strokeOpacity={0.5}
          />
          <XAxis
            dataKey="name"
            stroke="#94a3b8"
            tick={{ fill: '#94a3b8', fontSize: 12 }}
          />
          <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 12 }} />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{ stroke: 'rgba(148, 163, 184, 0.2)', strokeWidth: 2 }}
          />
          <Legend
            wrapperStyle={{
              fontSize: '12px',
              color: 'var(--color-accent-hex)',
              paddingTop: '8px',
            }}
          />
          <Line
            type="monotone"
            dataKey="metricA"
            stroke="var(--color-accent-hex)"
            strokeWidth={2.5}
            dot={{
              r: 4,
              fill: 'var(--color-accent-hex)',
              stroke: '#020617',
              strokeWidth: 2,
            }}
            activeDot={{
              r: 6,
              fill: 'var(--color-accent-secondary-hex)',
              stroke: '#020617',
              strokeWidth: 2,
            }}
          />
          <Line
            type="monotone"
            dataKey="metricB"
            stroke="var(--color-accent-secondary-hex)"
            strokeWidth={2.5}
            dot={{
              r: 4,
              fill: 'var(--color-accent-secondary-hex)',
              stroke: '#020617',
              strokeWidth: 2,
            }}
            activeDot={{
              r: 6,
              fill: 'var(--color-accent-hex)',
              stroke: '#020617',
              strokeWidth: 2,
            }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Chart;
