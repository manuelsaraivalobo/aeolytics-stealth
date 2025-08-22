
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, BarChart, Bar } from "recharts";

const Dashboard = () => {
  // Fake data for the visibility chart
  const visibilityData = [
    { month: "Jan", visibility: 65, mentions: 120 },
    { month: "Feb", visibility: 72, mentions: 135 },
    { month: "Mar", visibility: 78, mentions: 148 },
    { month: "Apr", visibility: 85, mentions: 162 },
    { month: "May", visibility: 92, mentions: 156 },
    { month: "Jun", visibility: 89, mentions: 171 }
  ];

  const chartConfig = {
    visibility: {
      label: "Visibility Score",
      color: "#5271ff",
    },
    mentions: {
      label: "Brand Mentions",
      color: "#5271ff",
    },
  };

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            See Your AI Presence at a Glance
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get comprehensive insights into how your brand appears across AI platforms.
          </p>
        </div>
        
        <div className="max-w-5xl mx-auto">
          {/* Simplified Dashboard */}
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl overflow-hidden border border-gray-200">
            {/* Browser Chrome - Simplified */}
            <div className="bg-gray-200 px-4 py-3 flex items-center border-b">
              <div className="flex space-x-1.5 mr-3">
                <div className="w-2.5 h-2.5 bg-red-400 rounded-full"></div>
                <div className="w-2.5 h-2.5 bg-yellow-400 rounded-full"></div>
                <div className="w-2.5 h-2.5 bg-green-400 rounded-full"></div>
              </div>
              <div className="bg-white rounded px-3 py-1 text-sm text-muted-foreground">
                app.aeolytics.com
              </div>
            </div>
            
            {/* Dashboard Content - More Lean */}
            <div className="p-6">
              {/* Header */}
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-foreground mb-1">Brand Visibility Dashboard</h3>
                <p className="text-sm text-muted-foreground">Real-time insights across AI platforms</p>
              </div>
              
              {/* Stats Cards - Simplified */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-white rounded-lg p-4 border border-gray-200">
                  <div className="text-2xl font-bold text-[#5271ff] mb-1">92%</div>
                  <div className="text-xs text-muted-foreground">Visibility</div>
                </div>
                <div className="bg-white rounded-lg p-4 border border-gray-200">
                  <div className="text-2xl font-bold text-[#5271ff] mb-1">24</div>
                  <div className="text-xs text-muted-foreground">Platforms</div>
                </div>
                <div className="bg-white rounded-lg p-4 border border-gray-200">
                  <div className="text-2xl font-bold text-purple-600 mb-1">156</div>
                  <div className="text-xs text-muted-foreground">Mentions</div>
                </div>
                <div className="bg-white rounded-lg p-4 border border-gray-200">
                  <div className="text-2xl font-bold text-emerald-600 mb-1">8.7</div>
                  <div className="text-xs text-muted-foreground">Sentiment</div>
                </div>
              </div>
              
              {/* Interactive Chart */}
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <h4 className="text-sm font-medium text-foreground mb-4">Visibility Trends</h4>
                <div className="h-48">
                  <ChartContainer config={chartConfig}>
                    <LineChart data={visibilityData}>
                      <XAxis 
                        dataKey="month" 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12 }}
                      />
                      <YAxis 
                        axisLine={false}
                        tickLine={false}
                        tick={{ fontSize: 12 }}
                      />
                      <ChartTooltip content={<ChartTooltipContent />} />
                      <Line 
                        type="monotone" 
                        dataKey="visibility" 
                        stroke="#5271ff" 
                        strokeWidth={2}
                        dot={{ fill: "#5271ff", strokeWidth: 2 }}
                      />
                    </LineChart>
                  </ChartContainer>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
