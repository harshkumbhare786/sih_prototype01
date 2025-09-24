import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Shield, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  MapPin, 
  Users, 
  Clock, 
  Filter,
  Eye,
  Search,
  MoreHorizontal
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";

const ModeratorDashboard = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterType, setFilterType] = useState("all");

  // Mock report data for moderation
  const reports = [
    {
      id: 1,
      title: "Oil Spill Near Mumbai Coast",
      type: "oil-spill",
      severity: "high",
      status: "pending",
      reporter: "Rajesh Kumar",
      reporterTrust: 85,
      location: "Mumbai, Maharashtra",
      timestamp: "2 hours ago",
      description: "Large oil spill observed near shipping lanes",
      images: 3,
      verification: {
        geoMatch: true,
        imageAnalysis: "Suspicious",
        timeConsistency: true,
        reporterHistory: "Good"
      }
    },
    {
      id: 2,
      title: "Tsunami Warning - Chennai",
      type: "tsunami",
      severity: "critical",
      status: "pending",
      reporter: "Dr. Priya Singh",
      reporterTrust: 95,
      location: "Chennai, Tamil Nadu",
      timestamp: "45 minutes ago",
      description: "Seismic activity detected, possible tsunami",
      images: 2,
      verification: {
        geoMatch: true,
        imageAnalysis: "Verified",
        timeConsistency: true,
        reporterHistory: "Excellent"
      }
    },
    {
      id: 3,
      title: "Plastic Debris Accumulation",
      type: "pollution",
      severity: "medium",
      status: "approved",
      reporter: "Amit Patel",
      reporterTrust: 70,
      location: "Goa Coast",
      timestamp: "3 hours ago",
      description: "Heavy plastic debris washed ashore",
      images: 5,
      verification: {
        geoMatch: true,
        imageAnalysis: "Verified",
        timeConsistency: true,
        reporterHistory: "Average"
      }
    },
    {
      id: 4,
      title: "False Cyclone Alert",
      type: "cyclone",
      severity: "high",
      status: "rejected",
      reporter: "Anonymous User",
      reporterTrust: 45,
      location: "Kerala Coast",
      timestamp: "1 day ago",
      description: "Cyclone approaching - URGENT",
      images: 1,
      verification: {
        geoMatch: false,
        imageAnalysis: "Fake",
        timeConsistency: false,
        reporterHistory: "Poor"
      }
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "warning";
      case "approved": return "success";
      case "rejected": return "destructive";
      default: return "secondary";
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical": return "destructive";
      case "high": return "destructive";
      case "medium": return "warning";
      case "low": return "secondary";
      default: return "secondary";
    }
  };

  const getTrustColor = (score: number) => {
    if (score >= 90) return "success";
    if (score >= 70) return "warning";
    return "destructive";
  };

  const handleApprove = (reportId: number) => {
    console.log("Approving report:", reportId);
    // In real app, make API call
  };

  const handleReject = (reportId: number) => {
    console.log("Rejecting report:", reportId);
    // In real app, make API call
  };

  const filteredReports = reports.filter(report => {
    const matchesSearch = report.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         report.reporter.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === "all" || report.status === filterStatus;
    const matchesType = filterType === "all" || report.type === filterType;
    
    return matchesSearch && matchesStatus && matchesType;
  });

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="text-3xl font-bold text-primary flex items-center">
              <Shield className="h-8 w-8 mr-3" />
              Moderator Dashboard
            </h1>
            <p className="text-muted-foreground">
              Review and verify ocean hazard reports
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <Avatar>
              <AvatarImage src={user?.avatar} />
              <AvatarFallback>{user?.name?.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium">{user?.name}</p>
              <p className="text-sm text-muted-foreground">Moderator</p>
            </div>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="shadow-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Pending Reports</p>
                    <p className="text-2xl font-bold text-warning">8</p>
                  </div>
                  <Clock className="h-8 w-8 text-warning" />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="shadow-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Approved Today</p>
                    <p className="text-2xl font-bold text-success">12</p>
                  </div>
                  <CheckCircle className="h-8 w-8 text-success" />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card className="shadow-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Rejected Today</p>
                    <p className="text-2xl font-bold text-destructive">3</p>
                  </div>
                  <XCircle className="h-8 w-8 text-destructive" />
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Card className="shadow-card">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Active Hazards</p>
                    <p className="text-2xl font-bold text-primary">5</p>
                  </div>
                  <AlertTriangle className="h-8 w-8 text-primary" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Report Management */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span className="flex items-center">
                  <AlertTriangle className="h-6 w-6 mr-2" />
                  Report Management
                </span>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <Search className="h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search reports..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-64"
                    />
                  </div>
                  <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="approved">Approved</SelectItem>
                      <SelectItem value="rejected">Rejected</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={filterType} onValueChange={setFilterType}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="tsunami">Tsunami</SelectItem>
                      <SelectItem value="oil-spill">Oil Spill</SelectItem>
                      <SelectItem value="cyclone">Cyclone</SelectItem>
                      <SelectItem value="pollution">Pollution</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredReports.map((report) => (
                  <motion.div
                    key={report.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="border border-border rounded-lg p-4 space-y-4"
                  >
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <h3 className="font-semibold text-lg">{report.title}</h3>
                          <Badge variant={getSeverityColor(report.severity)}>
                            {report.severity}
                          </Badge>
                          <Badge variant={getStatusColor(report.status)}>
                            {report.status}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Users className="h-4 w-4" />
                            <span>{report.reporter}</span>
                            <Badge variant={getTrustColor(report.reporterTrust)} className="text-xs">
                              Trust: {report.reporterTrust}%
                            </Badge>
                          </div>
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-4 w-4" />
                            <span>{report.location}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="h-4 w-4" />
                            <span>{report.timestamp}</span>
                          </div>
                        </div>
                        <p className="text-sm">{report.description}</p>
                      </div>
                      <Button variant="ghost" size="sm">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </div>

                    {/* Verification Info */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-3 bg-muted/30 rounded-md">
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Geo Match</p>
                        <Badge variant={report.verification.geoMatch ? "success" : "destructive"} className="text-xs">
                          {report.verification.geoMatch ? "✓" : "✗"}
                        </Badge>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Image Analysis</p>
                        <Badge variant={
                          report.verification.imageAnalysis === "Verified" ? "success" :
                          report.verification.imageAnalysis === "Suspicious" ? "warning" : "destructive"
                        } className="text-xs">
                          {report.verification.imageAnalysis}
                        </Badge>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Time Check</p>
                        <Badge variant={report.verification.timeConsistency ? "success" : "destructive"} className="text-xs">
                          {report.verification.timeConsistency ? "✓" : "✗"}
                        </Badge>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">Reporter History</p>
                        <Badge variant={
                          report.verification.reporterHistory === "Excellent" ? "success" :
                          report.verification.reporterHistory === "Good" ? "success" :
                          report.verification.reporterHistory === "Average" ? "warning" : "destructive"
                        } className="text-xs">
                          {report.verification.reporterHistory}
                        </Badge>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-muted-foreground">{report.images} images attached</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm" className="flex items-center space-x-1">
                          <MapPin className="h-4 w-4" />
                          <span>View Location</span>
                        </Button>
                        <Button variant="outline" size="sm" className="flex items-center space-x-1">
                          <Eye className="h-4 w-4" />
                          <span>View Details</span>
                        </Button>
                        {report.status === "pending" && (
                          <>
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => handleReject(report.id)}
                              className="flex items-center space-x-1"
                            >
                              <XCircle className="h-4 w-4" />
                              <span>Reject</span>
                            </Button>
                            <Button
                              variant="default"
                              size="sm"
                              onClick={() => handleApprove(report.id)}
                              className="flex items-center space-x-1"
                            >
                              <CheckCircle className="h-4 w-4" />
                              <span>Approve</span>
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default ModeratorDashboard;