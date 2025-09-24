import { useState } from "react";
import { motion } from "framer-motion";
import { 
  AlertTriangle, 
  Users, 
  MapPin, 
  TrendingUp,
  Award,
  Star,
  CheckCircle,
  Clock,
  Waves,
  Shield
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from "recharts";

const Dashboard = () => {
  const [timeRange, setTimeRange] = useState("7d");

  const stats = [
    {
      title: "Active Hazards",
      value: "24",
      change: "+12%",
      icon: AlertTriangle,
      trend: "up",
      color: "destructive"
    },
    {
      title: "Community Reports",
      value: "1,247",
      change: "+23%",
      icon: Users,
      trend: "up",
      color: "secondary"
    },
    {
      title: "Verified Locations",
      value: "89",
      change: "+8%",
      icon: MapPin,
      trend: "up",
      color: "success"
    },
    {
      title: "Trust Score",
      value: "94%",
      change: "+5%",
      icon: Shield,
      trend: "up",
      color: "primary"
    }
  ];

  const hazardData = [
    { name: "Tsunami", count: 5, severity: "high" },
    { name: "Flood", count: 12, severity: "medium" },
    { name: "Oil Spill", count: 3, severity: "high" },
    { name: "Cyclone", count: 4, severity: "medium" },
    { name: "Coastal Erosion", count: 8, severity: "low" }
  ];

  const pieData = [
    { name: "Verified", value: 65, color: "hsl(var(--success))" },
    { name: "Pending", value: 25, color: "hsl(var(--warning))" },
    { name: "Rejected", value: 10, color: "hsl(var(--destructive))" }
  ];

  const trendData = [
    { month: "Jan", reports: 45, verified: 38 },
    { month: "Feb", reports: 52, verified: 44 },
    { month: "Mar", reports: 78, verified: 65 },
    { month: "Apr", reports: 95, verified: 82 },
    { month: "May", reports: 124, verified: 108 },
    { month: "Jun", reports: 147, verified: 125 }
  ];

  const achievements = [
    { title: "Ocean Guardian", description: "50 verified reports", icon: Award, progress: 85 },
    { title: "Eagle Eye", description: "High accuracy reports", icon: Star, progress: 92 },
    { title: "Community Hero", description: "Help 100 people", icon: Users, progress: 67 }
  ];

  const recentAlerts = [
    {
      id: 1,
      type: "Tsunami Warning",
      location: "Bay of Bengal",
      time: "2 hours ago",
      severity: "high",
      status: "active"
    },
    {
      id: 2,
      type: "Oil Spill",
      location: "Mumbai Coast",
      time: "5 hours ago",
      severity: "medium",
      status: "investigating"
    },
    {
      id: 3,
      type: "Coastal Flood",
      location: "Kerala Backwaters",
      time: "1 day ago",
      severity: "low",
      status: "resolved"
    }
  ];

  return (
    <div className="container mx-auto px-4 py-6 space-y-6 relative">
      <video
        className="absolute inset-0 w-full h-full object-cover -z-10"
        src="/video.mp4"
        autoPlay
        loop
        muted
        playsInline
      />
      {/* Welcome Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="gradient-surface rounded-xl p-6 shadow-card"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-primary mb-2">Welcome Back, Ocean Guardian!</h1>
            <p className="text-muted-foreground">Monitor ocean hazards and protect coastal communities</p>
          </div>
          <div className="hidden md:block">
            <Waves className="h-16 w-16 text-primary/20" />
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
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
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className={`text-sm flex items-center mt-1 ${
                      stat.trend === 'up' ? 'text-success' : 'text-destructive'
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

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hazard Types Chart */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="h-5 w-5 mr-2 text-warning" />
              Active Hazards by Type
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={hazardData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Report Status Pie Chart */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <CheckCircle className="h-5 w-5 mr-2 text-success" />
              Report Verification Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Trends and Achievements */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Trends */}
        <Card className="lg:col-span-2 shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="h-5 w-5 mr-2 text-secondary" />
              Monthly Reporting Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="reports" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={3}
                  dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, r: 4 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="verified" 
                  stroke="hsl(var(--success))" 
                  strokeWidth={3}
                  dot={{ fill: "hsl(var(--success))", strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Achievements */}
        <Card className="shadow-card">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Award className="h-5 w-5 mr-2 text-accent" />
              Your Achievements
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {achievements.map((achievement, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <achievement.icon className="h-4 w-4 text-accent" />
                    <span className="text-sm font-medium">{achievement.title}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{achievement.progress}%</span>
                </div>
                <Progress value={achievement.progress} className="h-2" />
                <p className="text-xs text-muted-foreground">{achievement.description}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Recent Alerts */}
      <Card className="shadow-card">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center">
              <Clock className="h-5 w-5 mr-2 text-primary" />
              Recent Emergency Alerts
            </span>
            <Button variant="outline" size="sm">
              View All
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentAlerts.map((alert) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-smooth"
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-3 h-3 rounded-full ${
                    alert.severity === 'high' ? 'bg-destructive' :
                    alert.severity === 'medium' ? 'bg-warning' : 'bg-success'
                  } ${alert.status === 'active' ? 'animate-pulse' : ''}`} />
                  <div>
                    <h4 className="font-medium">{alert.type}</h4>
                    <p className="text-sm text-muted-foreground">{alert.location}</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge 
                    variant={alert.status === 'active' ? 'destructive' : 
                            alert.status === 'investigating' ? 'secondary' : 'default'}
                  >
                    {alert.status}
                  </Badge>
                  <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;