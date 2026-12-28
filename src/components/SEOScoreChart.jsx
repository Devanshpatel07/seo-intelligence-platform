import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

const chartData = [

    {day:"Mon" , score:62 },
    {day:"Tue" , score: 68 },
    {day:"Wed" , score: 65},
    {day:"Thu" , score:73 },
    {day:"Fri" , score: 76},
    {day:"Sat" , score: 79},
    {day:"Sun" , score:82 }
];

function SEOScoreCharts(){
    return (
        <div className="panel chart-panel">
            <div className="panel-header">
                <div>
                    <h3>SEO Performance</h3>
                    <p>
                        Weekly SEO score overview
                    </p>

                </div>
                <span className="chart-period"> Last 7 days</span>

            </div>

            <div className="chart-container">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                    data={chartData}
                    margin={{top : 15 , right : 10 , left : -15 , bottom : 0}}
                    >
                        <defs>
                            <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563eb" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#2563eb" stopOpacity={0.01} />
              </linearGradient>
                        </defs>

                        <CartesianGrid strokeDasharray= "3 3 " vertical={false}/>

                        <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 12 }}
            />

            <YAxis
              domain={[0, 100]}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#64748b", fontSize: 12 }}
            />

            <Tooltip/>
            <Area
             type="monotone"
              dataKey="score"
              stroke="#2563eb"
              strokeWidth={3}
              fill="url(#scoreGradient)"
              activeDot={{ r: 6 }}
              />

            
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

export default SEOScoreCharts;
