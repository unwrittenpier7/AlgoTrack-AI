import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

const COLORS = ["#60a5fa", "#f59e0b", "#f97316"];

function DifficultyPieChart({ data }) {
  return (
    <div className="panel p-5">
      <div className="mb-4">
        <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
          Difficulty Distribution
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Keep an eye on how balanced your solve portfolio is.
        </p>
      </div>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} dataKey="value" nameKey="name" innerRadius={70} outerRadius={95}>
              {data.map((entry, index) => (
                <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default DifficultyPieChart;
