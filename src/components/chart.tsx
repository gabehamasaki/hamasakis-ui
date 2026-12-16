import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export type ChartSeries = { key: string; label: string; color?: string };

export type ChartProps = {
  data: Record<string, string | number>[];
  xKey: string;
  series: ChartSeries[];
  type?: "bar" | "line";
  height?: number;
};

const palette = ["var(--lamp)", "var(--claude)", "var(--antigravity)", "var(--code-value)"];

/** Gráfico com as cores do tema; as séries herdam a paleta, sobrescreva com `color`. */
export function Chart({ data, xKey, series, type = "bar", height = 240 }: ChartProps) {
  const axis = { stroke: "var(--soft)", tick: { fill: "var(--soft)", fontSize: 12 } };
  const common = (
    <>
      <CartesianGrid stroke="var(--key-shade)" strokeDasharray="3 3" />
      <XAxis dataKey={xKey} {...axis} />
      <YAxis {...axis} />
      <Tooltip
        contentStyle={{ background: "var(--well)", border: "2px solid var(--line)", borderRadius: 0, color: "var(--text)" }}
        cursor={{ fill: "var(--bar)", opacity: 0.4 }}
      />
    </>
  );
  return (
    <ResponsiveContainer width="100%" height={height}>
      {type === "bar" ? (
        <BarChart data={data}>
          {common}
          {series.map((item, index) => (
            <Bar key={item.key} dataKey={item.key} name={item.label} fill={item.color ?? palette[index % palette.length]} stroke="var(--line)" strokeWidth={2} />
          ))}
        </BarChart>
      ) : (
        <LineChart data={data}>
          {common}
          {series.map((item, index) => (
            <Line key={item.key} dataKey={item.key} name={item.label} stroke={item.color ?? palette[index % palette.length]} strokeWidth={3} dot={{ r: 3 }} />
          ))}
        </LineChart>
      )}
    </ResponsiveContainer>
  );
}
