import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

interface WaterGraphProps {
  data: Array<{ day: string; intake: number; goal: number }>
}

export function WaterGraph({ data }: WaterGraphProps) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="intakeFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.55} />
              <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
          <XAxis dataKey="day" tick={{ fill: '#dbeafe', fontSize: 12 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#bfdbfe', fontSize: 12 }} axisLine={false} tickLine={false} width={40} />
          <Tooltip
            contentStyle={{
              borderRadius: '18px',
              border: '1px solid rgba(255,255,255,0.2)',
              background: 'rgba(15, 23, 42, 0.85)',
              backdropFilter: 'blur(18px)',
              color: '#fff',
            }}
          />
          <Area type="monotone" dataKey="goal" stroke="rgba(255,255,255,0.2)" strokeDasharray="6 6" fill="transparent" />
          <Area type="monotone" dataKey="intake" stroke="#67e8f9" strokeWidth={3} fill="url(#intakeFill)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
