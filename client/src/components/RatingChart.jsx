import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

function RatingChart({ data }) {
  return (
    <div className="panel p-5">
      <div className="mb-4">
        <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
          Contest Rating Trend
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Follow rating momentum across your recent contests.
        </p>
      </div>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#33415522" />
            <XAxis dataKey="contestName" hide />
            <YAxis stroke="#94a3b8" />
            <Tooltip />
            <Line type="monotone" dataKey="rating" stroke="#318bdd" strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default RatingChart;
