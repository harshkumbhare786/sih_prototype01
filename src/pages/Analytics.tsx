import { useState } from "react";
import { motion } from "framer-motion";
import { 
  TrendingUp, 
  BarChart3, 
  PieChart, 
  Activity,
  Calendar,
  Globe,
  Users,
  AlertTriangle,
  CheckCircle,
  Clock,
  Brain,
  Share2,
  MessageSquare,
  Filter
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart as RechartsPie,
  Pie,
  Cell,
  LineChart,
  Line,
  AreaChart,
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from "recharts";

const Analytics = () => {
  const [timeRange, setTimeRange] = useState("7d");
  const [selectedMetric, setSelectedMetric] = useState("all");

  // Mock analytics data
  const overviewStats = [
    {
      title: "Total Reports",
      value: "12,456",
      change: "+23.5%",
      trend: "up",
      icon: BarChart3,
      color: "primary"
    },
    {
      title: "Verification Rate",
      value: "89.2%",
      change: "+5.1%",
      trend: "up",
      icon: CheckCircle,
      color: "success"
    },
    {
      title: "Response Time",
      value: "4.2 min",
      change: "-12.3%",
      trend: "down",
      icon: Clock,
      color: "warning"
    },
    {
      title: "Lives Protected",
      value: "567K",
      change: "+18.7%",
      trend: "up",
      icon: Users,
      color: "accent"
    }
  ];

  const hazardTrendsData = [
    { month: "Jan", tsunami: 12, cyclone: 8, flood: 25, oilSpill: 5, total: 50 },
    { month: "Feb", tsunami: 15, cyclone: 12, flood: 30, oilSpill: 8, total: 65 },
    { month: "Mar", tsunami: 8, cyclone: 18, flood: 35, oilSpill: 6, total: 67 },
    { month: "Apr", tsunami: 20, cyclone: 15, flood: 40, oilSpill: 10, total: 85 },
    { month: "May", tsunami: 25, cyclone: 22, flood: 45, oilSpill: 12, total: 104 },
    { month: "Jun", tsunami: 18, cyclone: 28, flood: 38, oilSpill: 9, total: 93 }
  ];

  const severityDistribution = [
    { name: "Low Risk", value: 45, color: "hsl(var(--success))" },
    { name: "Medium Risk", value: 35, color: "hsl(var(--warning))" },
    { name: "High Risk", value: 15, color: "hsl(var(--destructive))" },
    { name: "Critical", value: 5, color: "hsl(var(--primary))" }
  ];

  const geographicData = [
    { region: "Mumbai", reports: 2456, verified: 2203, accuracy: 89.7 },
    { region: "Chennai", reports: 1890, verified: 1701, accuracy: 90.0 },
    { region: "Kochi", reports: 1567, verified: 1410, accuracy: 90.0 },
    { region: "Visakhapatnam", reports: 1234, verified: 1097, accuracy: 88.9 },
    { region: "Goa", reports: 987, verified: 876, accuracy: 88.7 },
    { region: "Puducherry", reports: 756, verified: 673, accuracy: 89.0 }
  ];

  const socialSentimentData = [
    { platform: "Twitter", positive: 65, neutral: 25, negative: 10 },
    { platform: "Facebook", positive: 58, neutral: 32, negative: 10 },
    { platform: "Instagram", positive: 72, neutral: 22, negative: 6 },
    { platform: "News", positive: 45, neutral: 40, negative: 15 },
    { platform: "WhatsApp", positive: 68, neutral: 28, negative: 4 }
  ];

  const aiPerformanceData = [
    { metric: "Image Validation", score: 94 },
    { metric: "Geo-location Accuracy", score: 91 },
    { metric: "Fake Detection", score: 87 },
    { metric: "Severity Assessment", score: 89 },
    { metric: "Content Analysis", score: 92 },
    { metric: "Risk Prediction", score: 85 }
  ];

  const realTimeActivity = [
    { time: "14:30", activity: "Tsunami alert verified in Bay of Bengal", type: "critical" },
    { time: "14:25", activity: "Oil spill reported in Mumbai harbor", type: "medium" },
    { time: "14:20", activity: "Community vote: Flood report verified", type: "success" },
    { time: "14:15", activity: "AI flagged suspicious cyclone report", type: "warning" },
    { time: "14:10", activity: "New user registered from Kochi", type: "info" },
    { time: "14:05", activity: "Emergency response team notified", type: "critical" }
  ];

  const keywordTrends = [
    { keyword: "tsunami warning", mentions: 2456, change: "+45%" },
    { keyword: "cyclone vayu", mentions: 1890, change: "+67%" },
    { keyword: "oil spill mumbai", mentions: 1234, change: "+23%" },
    { keyword: "coastal flood", mentions: 987, change: "+12%" },
    { keyword: "fishing ban", mentions: 756, change: "-8%" }
  ];

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row sm:items-center sm:justify-between"
      >
        <div>
          <h1 className="text-4xl font-bold text-primary mb-2">Analytics Dashboard</h1>
          <p className="text-muted-foreground">
            Comprehensive insights into ocean hazard reporting and social media sentiment
          </p>
        </div>
        <div className="flex items-center space-x-4 mt-4 sm:mt-0">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="24h">Last 24h</SelectItem>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 3 months</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </Button>
        </div>
      </motion.div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {overviewStats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className="ocean-glow hover:shadow-wave transition-wave">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                    <p className={`text-sm flex items-center mt-1 ${
                      stat.trend === 'up' ? 'text-success' : 'text-warning'
                    }`}>
                      <TrendingUp className="h-3 w-3 mr-1" />
                      {stat.change}
                    </p>
                  </div>
                  <div className={`p-3 rounded-lg bg-${stat.color}/10`}>
                    <stat.icon className={`h-6 w-6 text-${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Main Analytics Content */}
      <Tabs defaultValue="trends" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="trends">Hazard Trends</TabsTrigger>
          <TabsTrigger value="social">Social Analytics</TabsTrigger>
          <TabsTrigger value="ai">AI Performance</TabsTrigger>
          <TabsTrigger value="geographic">Geographic</TabsTrigger>
          <TabsTrigger value="realtime">Real-time</TabsTrigger>
        </TabsList>

        {/* Hazard Trends */}
        <TabsContent value="trends" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BarChart3 className="h-5 w-5 mr-2 text-primary" />
                  Monthly Hazard Reports
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={hazardTrendsData}>
                    <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="tsunami" fill="hsl(var(--destructive))" />
                    <Bar dataKey="cyclone" fill="hsl(var(--warning))" />
                    <Bar dataKey="flood" fill="hsl(var(--secondary))" />
                    <Bar dataKey="oilSpill" fill="hsl(var(--accent))" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <PieChart className="h-5 w-5 mr-2 text-secondary" />
                  Severity Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsPie>
                    <Pie
                      data={severityDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {severityDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </RechartsPie>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <TrendingUp className="h-5 w-5 mr-2 text-accent" />
                Total Reports Trend
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <AreaChart data={hazardTrendsData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Area 
                    type="monotone" 
                    dataKey="total" 
                    stroke="hsl(var(--primary))" 
                    fill="hsl(var(--primary))"
                    fillOpacity={0.3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Social Analytics */}
        <TabsContent value="social" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MessageSquare className="h-5 w-5 mr-2 text-primary" />
                  Social Media Sentiment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={socialSentimentData} layout="horizontal">
                    <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                    <XAxis type="number" />
                    <YAxis dataKey="platform" type="category" />
                    <Tooltip />
                    <Bar dataKey="positive" fill="hsl(var(--success))" />
                    <Bar dataKey="neutral" fill="hsl(var(--muted))" />
                    <Bar dataKey="negative" fill="hsl(var(--destructive))" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="shadow-card">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="h-5 w-5 mr-2 text-secondary" />
                  Trending Keywords
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {keywordTrends.map((keyword, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div>
                        <h4 className="font-medium text-sm">{keyword.keyword}</h4>
                        <p className="text-xs text-muted-foreground">{keyword.mentions} mentions</p>
                      </div>
                      <Badge variant={keyword.change.startsWith('+') ? 'success' : 'destructive'}>
                        {keyword.change}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* AI Performance */}
        <TabsContent value="ai" className="space-y-6">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Brain className="h-5 w-5 mr-2 text-accent" />
                AI System Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <RadarChart data={aiPerformanceData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="metric" />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} />
                  <Radar
                    name="Performance"
                    dataKey="score"
                    stroke="hsl(var(--primary))"
                    fill="hsl(var(--primary))"
                    fillOpacity={0.3}
                  />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Geographic */}
        <TabsContent value="geographic" className="space-y-6">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Globe className="h-5 w-5 mr-2 text-secondary" />
                Regional Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {geographicData.map((region, index) => (
                  <div key={index} className="p-4 border border-border rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold">{region.region}</h3>
                      <Badge variant="secondary">{region.accuracy}% accuracy</Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Total Reports:</span>
                        <p className="font-medium">{region.reports.toLocaleString()}</p>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Verified:</span>
                        <p className="font-medium text-success">{region.verified.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Real-time */}
        <TabsContent value="realtime" className="space-y-6">
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Activity className="h-5 w-5 mr-2 text-primary" />
                Live Activity Feed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {realTimeActivity.map((activity, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-smooth"
                  >
                    <div className={`w-2 h-2 rounded-full ${
                      activity.type === 'critical' ? 'bg-destructive animate-pulse' :
                      activity.type === 'warning' ? 'bg-warning' :
                      activity.type === 'success' ? 'bg-success' :
                      'bg-muted'
                    }`} />
                    <div className="flex-1">
                      <p className="text-sm">{activity.activity}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Analytics;