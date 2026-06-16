import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

function ContestChart({ data }) {
  return (
    <div className="panel p-5">
      <div className="mb-4">
        <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
          Contest Ranking Trend
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Lower is better. Use this to spot consistency improvements.
        </p>
      </div>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="rankingFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="5%" stopColor="#ff7a18" stopOpacity={0.45} />
                <stop offset="95%" stopColor="#ff7a18" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#33415522" />
            <XAxis dataKey="contestName" hide />
            <YAxis reversed stroke="#94a3b8" />
            <Tooltip />
            <Area type="monotone" dataKey="ranking" stroke="#ff7a18" fill="url(#rankingFill)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default ContestChart;
