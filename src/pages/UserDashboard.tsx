import React from 'react';
import { 
  Shield, 
  MapPin, 
  Users, 
  Award, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Star,
  Eye,
  ThumbsUp,
  MessageSquare
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer,
  LineChart,
  Line,
  Area,
  AreaChart
} from 'recharts';
import { useAuth } from '@/contexts/AuthContext';

import { useLanguage } from '@/contexts/LanguageContext';

const UserDashboard = () => {
  // Mock data for report verification status
  const verificationData = [
    { name: 'Verified', value: 18, color: 'hsl(var(--ocean-success))' },
    { name: 'Pending', value: 6, color: 'hsl(var(--ocean-warning))' },
    { name: 'Rejected', value: 0, color: 'hsl(var(--ocean-destructive))' }
  ];
  const { user } = useAuth();
  // Mock data for user dashboard
  const stats = [
    {
      title: 'Reports Submitted',
      value: "24",
      change: 'Change this month',
      icon: MapPin,
      color: "text-ocean-primary"
    },
    {
      title: 'Trust Score',
      value: `${user?.trustScore || 85}%`,
      change: 'Change this week',
      icon: Shield,
      color: "text-ocean-accent"
    },
    {
      title: 'Community Points',
      value: user?.points?.toLocaleString() || "1,250",
      change: 'Change today',
      icon: Award,
      color: "text-coral-primary"
    },
    {
      title: 'Reports Verified',
      value: "18/24",
      change: 'Success rate',
      icon: CheckCircle,
      color: "text-ocean-success"
    }
  ];

  const reportData = [
    { type: 'Oil Spill', count: 8 },
    { type: 'Marine Debris', count: 6 },
    { type: 'Erosion', count: 4 },
    { type: 'Pollution', count: 3 },
    { type: 'Wildlife Distress', count: 3 }
  ];

  const weeklyActivity = [
    { day: 'Mon', reports: 2, views: 45 },
    { day: 'Tue', reports: 1, views: 32 },
    { day: 'Wed', reports: 4, views: 78 },
    { day: 'Thu', reports: 3, views: 56 },
    { day: 'Fri', reports: 2, views: 41 },
    { day: 'Sat', reports: 5, views: 89 },
    { day: 'Sun', reports: 1, views: 23 }
  ];

  const recentReports = [
    {
      id: "1",
      title: "Oil Spill near Marina",
      location: "Mumbai Coast",
      status: "verified",
      date: "2 hours ago",
      views: 234,
      likes: 18,
      comments: 7
    },
    {
      id: "2",
      title: "Plastic Debris Accumulation",
      location: "Chennai Beach",
      status: "pending",
      date: "1 day ago",
      views: 156,
      likes: 12,
      comments: 4
    },
    {
      id: "3",
      title: "Coastal Erosion Alert",
      location: "Goa Coastline",
      status: "verified",
      date: "3 days ago",
      views: 412,
      likes: 31,
      comments: 15
    }
  ];

  const achievements = [
    { name: "Ocean Explorer", description: "Submitted first hazard report", earned: true },
    { name: "Trust Builder", description: "Achieved 80% trust score", earned: true },
    { name: "Community Hero", description: "Helped 50+ people", earned: false },
    { name: "Eagle Eye", description: "Spotted 100+ hazards", earned: false }
  ];

  return (
    <div className="container mx-auto p-6 space-y-8">
      {/* Media Upload Section */}
      <div className="mb-8">
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Upload Media</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div>
                <label className="block font-medium mb-1" htmlFor="photo">Upload Photo</label>
                <input type="file" id="photo" accept="image/*" className="block w-full" />
              </div>
              <div>
                <label className="block font-medium mb-1" htmlFor="video">Upload Video</label>
                <input type="file" id="video" accept="video/*" className="block w-full" />
              </div>
              <div>
                <label className="block font-medium mb-1" htmlFor="audio">Upload Audio</label>
                <input type="file" id="audio" accept="audio/*" className="block w-full" />
              </div>
              <Button type="submit" className="mt-2">Upload</Button>
            </form>
          </CardContent>
        </Card>
      </div>
      {/* Welcome Section */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-ocean-text">Welcome Back</h1>
          <p className="text-muted-foreground">Your Contributions Overview</p>
        </div>
        <div className="flex items-center gap-4">
          <Badge variant="outline" className="text-lg px-4 py-2">
            <Award className="h-4 w-4 mr-2" />
            Level
          </Badge>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="glass-card hover-glow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-ocean-primary">{stat.change}</p>
                </div>
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Reports by Type */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Reports by Type</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={reportData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="type" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="hsl(var(--ocean-primary))" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Verification Status */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Report Verification Status</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={verificationData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      dataKey="value"
                    >
                      {verificationData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 flex justify-center gap-4">
                  {verificationData.map((item, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm">{item.name}: {item.value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Trust Score Progress */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Trust Score Progress</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span>Current Trust Score</span>
                  <span className="font-bold">{user?.trustScore || 85}%</span>
                </div>
                <Progress value={user?.trustScore || 85} className="w-full" />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Beginner (0%)</span>
                  <span>Expert (100%)</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          <div className="grid gap-6">
            {recentReports.map((report) => (
              <Card key={report.id} className="glass-card">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3">
                        <h3 className="font-semibold">{report.title}</h3>
                        <Badge 
                          variant={report.status === 'verified' ? 'default' : 'secondary'}
                          className={report.status === 'verified' ? 'bg-ocean-success' : ''}
                        >
                          {report.status === 'verified' ? (
                            <CheckCircle className="h-3 w-3 mr-1" />
                          ) : (
                            <Clock className="h-3 w-3 mr-1" />
                          )}
                          {report.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        {report.location} • {report.date}
                      </p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Eye className="h-4 w-4" />
                          {report.views}
                        </span>
                        <span className="flex items-center gap-1">
                          <ThumbsUp className="h-4 w-4" />
                          {report.likes}
                        </span>
                        <span className="flex items-center gap-1">
                          <MessageSquare className="h-4 w-4" />
                          {report.comments}
                        </span>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">View Details</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <Card key={index} className={`glass-card ${achievement.earned ? 'border-ocean-success' : 'opacity-60'}`}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-full ${achievement.earned ? 'bg-ocean-success/20' : 'bg-muted'}`}>
                      <Award className={`h-6 w-6 ${achievement.earned ? 'text-ocean-success' : 'text-muted-foreground'}`} />
                    </div>
                    <div>
                      <h3 className="font-semibold">{achievement.name}</h3>
                      <p className="text-sm text-muted-foreground">{achievement.description}</p>
                      {achievement.earned && (
                        <Badge variant="outline" className="mt-2 text-ocean-success border-ocean-success">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Earned
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="activity" className="space-y-6">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Weekly Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={weeklyActivity}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Area 
                    type="monotone" 
                    dataKey="reports" 
                    stackId="1"
                    stroke="hsl(var(--ocean-primary))" 
                    fill="hsl(var(--ocean-primary))" 
                    fillOpacity={0.6}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="views" 
                    stackId="2"
                    stroke="hsl(var(--ocean-secondary))" 
                    fill="hsl(var(--ocean-secondary))" 
                    fillOpacity={0.6}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default UserDashboard;