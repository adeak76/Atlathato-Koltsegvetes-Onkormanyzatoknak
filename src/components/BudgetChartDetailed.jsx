import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import config from '../config/config.json';

//const COLORS_EXPENSE = ['#F87171', '#EF4444', '#DC2626', '#B91C1C', '#7F1D1D'];

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        const data = payload[0].payload;
        const isPlan = data.isPlan;

        return (
            <div className="glass-panel" style={{ padding: '1rem', border: isPlan ? '1px solid var(--brand-primary)' : '' }}>
                <p style={{ fontWeight: 600, marginBottom: '0.5rem' }}>{label} {isPlan && '(Tervezet)'}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {payload.map((entry, index) => (
                        <div key={index} style={{ color: entry.color, display: 'flex', justifyContent: 'space-between', gap: '2rem' }}>
                            <span>{entry.name}:</span>
                            <strong>{new Intl.NumberFormat('hu-HU', { style: 'currency', currency: 'HUF', maximumFractionDigits: 0 }).format(entry.value)}</strong>
                        </div>
                    ))}
                </div>
            </div>
        );
    }
    return null;
};

export default function BudgetChartDetailed({ data, onYearClick, selectedYear }) {
    // Map data to display format
    const chartData = data.map(item => ({
        name: item.year.toString(),
        "Személyi jellegű": item.expense.szemelyi + item.expense.jarulek + item.expense.koh,
        "Dologi (közüzemi)": item.expense.DologiKozuzemi,
        "Dologi (fenntartási)": item.expense.DologiFenntartasi,
        "Pénzbeni juttatás": item.expense.penzbeni,
        "Egyéb kiadás": item.expense.egyeb,
        Egyenleg: item.balance,
        isPlan: item.isPlan,
        year: item.year,
        //"Infláció" : item.InflacioKummulalt
    }));

    return (
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', height: '400px' }}>
            <h3 style={{ fontSize: '1.2rem', color: 'var(--text-muted)', margin: 0 }}>Költségvetési Trendek Részletesen (Éves Bontás)</h3>
            <div style={{ flex: 1, minHeight: 0 }}>
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        data={chartData}
                        margin={{ top: 30, right: 30, left: 20, bottom: 0 }}
                        onClick={(e) => {
                            if (e && e.activePayload) {
                                onYearClick(e.activePayload[0].payload.year);
                            }
                        }}
                    >
                        <defs>
                            <linearGradient id="colorDologiKozuzemi" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="var(--accent-DologiKozuzemi)" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="var(--accent-DologiKozuzemi)" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorDologiFenntartasi" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="var(--accent-DologiFenntartasi)" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="var(--accent-DologiFenntartasi)" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorPenzbeniJuttatas" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="var(--accent-PenzbeniJuttatas)" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="var(--accent-PenzbeniJuttatas)" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorEgyebKiadas" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="var(--accent-EgyebKiadas)" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="var(--accent-EgyebKiadas)" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorSzemelyiJellegu" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="var(--accent-SzemelyiJellegu)" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="var(--accent-SzemelyiJellegu)" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.08)" vertical={false} />
                        <XAxis
                            dataKey="name"
                            stroke="var(--text-muted)"
                            tick={{ fill: 'var(--text-muted)' }}
                            tickLine={false}
                        />
                        <YAxis
                            stroke="var(--text-muted)"
                            tick={{ fill: 'var(--text-muted)' }}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => `${(value / 1e6).toFixed(0)} millió`}
                            width={65}
                        />
                        <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(0,0,0,0.15)', strokeWidth: 1, strokeDasharray: '5 5' }} />
                        <ReferenceLine x={(config.alapEv - 1).toString()} stroke="var(--brand-primary)" strokeDasharray="3 3" label={{ position: 'top', value: 'Tény → Terv', fill: 'var(--brand-primary)', fontSize: 12 }} />

                        <Area
                            type="monotone"
                            dataKey="Személyi jellegű"
                            //stroke="var(--accent-SzemelyiJellegu)"
                            stroke="#000000"
                            strokeWidth={3}
                            fillOpacity={1}
                            //fill="url(#colorSzemelyiJellegu)"
                            fill="#F87171"
                            activeDot={{ r: 8, fill: 'var(--accent-SzemelyiJellegu)', stroke: '#ffffff', strokeWidth: 2 }}
                        />
                        <Area
                            type="monotone"
                            dataKey="Dologi (közüzemi)"
                            //stroke="var(--accent-DologiKozuzemi)"
                            stroke="#000000"
                            strokeWidth={3}
                            fillOpacity={1}
                            //fill="url(#colorDologiKozuzemi)"
                            fill="#7F1D1D"
                            activeDot={{ r: 8, fill: 'var(--accent-DologiKozuzemi)', stroke: '#EF4444', strokeWidth: 2 }}
                        />
                        <Area
                            type="monotone"
                            dataKey="Dologi (fenntartási)"
                            //stroke="var(--accent-DologiFenntartasi)"
                            stroke="#000000"
                            strokeWidth={3}
                            fillOpacity={1}
                            //fill="url(#colorDologiFenntartasi)"
                            fill="#B91C1C"
                            activeDot={{ r: 8, fill: 'var(--accent-DologiFenntartasi)', stroke: '#DC2626', strokeWidth: 2 }}
                        />
                        <Area
                            type="monotone"
                            dataKey="Pénzbeni juttatás"
                            //stroke="var(--accent-PenzbeniJuttatas)"
                            stroke="#000000"
                            strokeWidth={3}
                            fillOpacity={1}
                            //fill="url(#colorPenzbeniJuttatas)"
                            fill="#DC2626"
                            activeDot={{ r: 8, fill: 'var(--accent-PenzbeniJuttatas)', stroke: '#B91C1C', strokeWidth: 2 }}
                        />
                        <Area
                            type="monotone"
                            dataKey="Egyéb kiadás"
                            //stroke="var(--accent-EgyebKiadas)"
                            stroke="#000000"
                            strokeWidth={3}
                            fillOpacity={1}
                            //fill="url(#colorEgyebKiadas)"
                            fill="#EF4444"
                            activeDot={{ r: 8, fill: 'var(--accent-EgyebKiadas)', stroke: '#7F1D1D', strokeWidth: 2 }}
                        />
                                          
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
