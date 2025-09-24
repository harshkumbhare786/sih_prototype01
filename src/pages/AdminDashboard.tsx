import React, { useState } from 'react';
import { 
  Users, 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  MapPin, 
  TrendingUp,
  Eye,
  MoreHorizontal,
  UserPlus,
  Settings,
  Ban,
  Award,
  Filter,
  Search,
  Download
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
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

const AdminDashboard = () => {
  const [selectedTab, setSelectedTab] = useState("overview");
  const { t } = require('@/contexts/LanguageContext');
  const [userFilter, setUserFilter] = useState("all");
  const [reportFilter, setReportFilter] = useState("all");

  // Mock data for admin dashboard
  const stats = [
    {
      title: "Total Users",
      value: "12,847",
      change: "+234 this week",
      icon: Users,
      color: "text-ocean-primary"
    },
    {
      title: "Pending Reports",
      value: "156",
      change: "+23 today",
      icon: AlertTriangle,
      color: "text-coral-primary"
    },
    {
      title: "Verified Reports",
      value: "2,341",
      change: "+89 this week",
      icon: CheckCircle,
      color: "text-ocean-success"
    },
    {
      title: "Average Trust Score",
      value: "82.4%",
      change: "+2.1% this month",
      icon: Shield,
      color: "text-ocean-accent"
    }
  ];

  const pendingReports = [
    {
      id: "R001",
      title: "Oil Spill Detection",
      reporter: "John Smith",
      location: "Mumbai Coast",
      severity: "High",
      submitted: "2 hours ago",
      trustScore: 85,
      attachments: 3
    },
    {
      id: "R002",
      title: "Marine Debris",
      reporter: "Sarah Chen",
      location: "Chennai Beach",
      severity: "Medium",
      submitted: "4 hours ago",
      trustScore: 92,
      attachments: 2
    },
    {
      id: "R003",
      title: "Coastal Erosion",
      reporter: "Raj Patel",
      location: "Goa Coastline",
      severity: "Low",
      submitted: "1 day ago",
      trustScore: 78,
      attachments: 1
    }
  ];

  const users = [
    {
      id: "U001",
      name: "John Smith",
      email: "john@example.com",
      role: "User",
      trustScore: 85,
      reports: 12,
      joined: "2024-01-15",
      status: "Active"
    },
    {
      id: "U002",
      name: "Sarah Chen",
      email: "sarah@example.com",
      role: "Moderator",
      trustScore: 92,
      reports: 34,
      joined: "2023-11-20",
      status: "Active"
    },
    {
      id: "U003",
      name: "Raj Patel",
      email: "raj@example.com",
      role: "User",
      trustScore: 78,
      reports: 8,
      joined: "2024-02-01",
      status: "Warning"
    }
  ];

  const regionData = [
    { region: 'Mumbai', reports: 456, verified: 380 },
    { region: 'Chennai', reports: 342, verified: 298 },
    { region: 'Goa', reports: 278, verified: 234 },
    { region: 'Kochi', reports: 189, verified: 156 },
    { region: 'Vizag', reports: 156, verified: 134 }
  ];

  const trendData = [
    { month: 'Jan', reports: 1245, falseReports: 89 },
    { month: 'Feb', reports: 1456, falseReports: 76 },
    { month: 'Mar', reports: 1678, falseReports: 92 },
    { month: 'Apr', reports: 1834, falseReports: 84 },
    { month: 'May', reports: 1923, falseReports: 67 },
    { month: 'Jun', reports: 2156, falseReports: 58 }
  ];

  const severityData = [
    { name: 'Critical', value: 12, color: '#DC2626' },
    { name: 'High', value: 34, color: '#EA580C' },
    { name: 'Medium', value: 78, color: '#D97706' },
    { name: 'Low', value: 32, color: '#16A34A' }
  ];

  const handleApproveReport = (reportId: string) => {
    console.log('Approving report:', reportId);
  };

  const handleRejectReport = (reportId: string) => {
    console.log('Rejecting report:', reportId);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-ocean-text">{t('admin.dashboardTitle')}</h1>
          <p className="text-muted-foreground">{t('admin.dashboardDesc')}</p>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="outline" className="flex items-center gap-2">
            <Download className="h-4 w-4" />
            {t('admin.exportData')}
          </Button>
          <Button className="ocean-gradient">
            <UserPlus className="h-4 w-4 mr-2" />
            {t('admin.addUser')}
          </Button>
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
      <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">{t('admin.tabOverview')}</TabsTrigger>
          <TabsTrigger value="reports">{t('admin.tabReports')}</TabsTrigger>
          <TabsTrigger value="users">{t('admin.tabUsers')}</TabsTrigger>
          <TabsTrigger value="analytics">{t('admin.tabAnalytics')}</TabsTrigger>
          <TabsTrigger value="settings">{t('admin.tabSettings')}</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Regional Reports */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Reports by Region</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={regionData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="region" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="reports" fill="hsl(var(--ocean-primary))" />
                    <Bar dataKey="verified" fill="hsl(var(--ocean-success))" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Severity Distribution */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Report Severity Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={severityData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      dataKey="value"
                    >
                      {severityData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {severityData.map((item, index) => (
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

          {/* Trend Analysis */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Monthly Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="reports" 
                    stroke="hsl(var(--ocean-primary))" 
                    strokeWidth={2}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="falseReports" 
                    stroke="hsl(var(--coral-primary))" 
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search reports..."
                  className="pl-10 w-64"
                />
              </div>
              <Select value={reportFilter} onValueChange={setReportFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Reports</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="verified">Verified</SelectItem>
                  <SelectItem value="rejected">Rejected</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Pending Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Report ID</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>Reporter</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Severity</TableHead>
                    <TableHead>Trust Score</TableHead>
                    <TableHead>Submitted</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pendingReports.map((report) => (
                    <TableRow key={report.id}>
                      <TableCell className="font-medium">{report.id}</TableCell>
                      <TableCell>{report.title}</TableCell>
                      <TableCell>{report.reporter}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {report.location}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getSeverityColor(report.severity)}>
                          {report.severity}
                        </Badge>
                      </TableCell>
                      <TableCell>{report.trustScore}%</TableCell>
                      <TableCell>{report.submitted}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            className="bg-ocean-success hover:bg-ocean-success/80"
                            onClick={() => handleApproveReport(report.id)}
                          >
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleRejectReport(report.id)}
                          >
                            Reject
                          </Button>
                          <Button size="sm" variant="outline">
                            <Eye className="h-3 w-3" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users" className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search users..."
                  className="pl-10 w-64"
                />
              </div>
              <Select value={userFilter} onValueChange={setUserFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Filter by role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Users</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="moderator">Moderator</SelectItem>
                  <SelectItem value="user">User</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle>User Management</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Trust Score</TableHead>
                    <TableHead>Reports</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell className="font-medium">{user.id}</TableCell>
                      <TableCell>{user.name}</TableCell>
                      <TableCell>{user.email}</TableCell>
                      <TableCell>
                        <Badge variant={user.role === 'Admin' ? 'default' : 'secondary'}>
                          {user.role}
                        </Badge>
                      </TableCell>
                      <TableCell>{user.trustScore}%</TableCell>
                      <TableCell>{user.reports}</TableCell>
                      <TableCell>
                        <Badge 
                          variant={user.status === 'Active' ? 'default' : 'destructive'}
                          className={user.status === 'Active' ? 'bg-ocean-success' : ''}
                        >
                          {user.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent>
                            <DropdownMenuItem>
                              <Eye className="h-4 w-4 mr-2" />
                              View Profile
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Settings className="h-4 w-4 mr-2" />
                              Edit Role
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Award className="h-4 w-4 mr-2" />
                              Manage Badges
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">
                              <Ban className="h-4 w-4 mr-2" />
                              Suspend User
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>User Growth</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Area 
                      type="monotone" 
                      dataKey="reports" 
                      stroke="hsl(var(--ocean-primary))" 
                      fill="hsl(var(--ocean-primary))" 
                      fillOpacity={0.6}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle>False Report Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={trendData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line 
                      type="monotone" 
                      dataKey="falseReports" 
                      stroke="hsl(var(--coral-primary))" 
                      strokeWidth={3}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>System Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-medium">Trust Score Threshold</h4>
                  <Input type="number" defaultValue="70" />
                  <p className="text-sm text-muted-foreground">Minimum trust score for auto-verification</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium">Report Review Time</h4>
                  <Select defaultValue="24">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="12">12 hours</SelectItem>
                      <SelectItem value="24">24 hours</SelectItem>
                      <SelectItem value="48">48 hours</SelectItem>
                      <SelectItem value="72">72 hours</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button className="ocean-gradient">Save Settings</Button>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Notification Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-medium">Emergency Alert Threshold</h4>
                  <Select defaultValue="high">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="critical">Critical Only</SelectItem>
                      <SelectItem value="high">High & Above</SelectItem>
                      <SelectItem value="medium">Medium & Above</SelectItem>
                      <SelectItem value="all">All Reports</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium">Auto-notification Range</h4>
                  <Input type="number" defaultValue="50" placeholder="Radius in km" />
                </div>
                <Button className="ocean-gradient">Update Notifications</Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AdminDashboard;