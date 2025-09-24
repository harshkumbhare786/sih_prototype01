import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Users, 
  MessageCircle, 
  Heart, 
  Share2, 
  MapPin,
  Clock,
  CheckCircle,
  AlertTriangle,
  Eye,
  ThumbsUp,
  Award,
  Filter,
  Search,
  Star
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const Community = () => {
  const [selectedTab, setSelectedTab] = useState("recent");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");

  // Mock community data
  const communityPosts = [
    {
      id: 1,
      author: {
        name: "Priya Sharma",
        avatar: "/api/placeholder/40/40",
        badge: "Ocean Guardian",
        trustScore: 94,
        location: "Mumbai"
      },
      type: "tsunami",
      title: "Unusual wave patterns observed at Juhu Beach",
      description: "Noticed strange receding water patterns this morning around 6 AM. Local fishermen also reported unusual fish behavior. Shared location and photos for verification.",
      image: "/api/placeholder/400/200",
      timestamp: "2 hours ago",
      location: "Juhu Beach, Mumbai",
      severity: "medium",
      status: "verified",
      likes: 24,
      comments: 8,
      shares: 5,
      views: 142,
      isLiked: false,
      verificationDetails: {
        aiScore: 89,
        communityVotes: 12,
        officialVerified: true
      }
    },
    {
      id: 2,
      author: {
        name: "Captain Rajesh Kumar",
        avatar: "/api/placeholder/40/40",
        badge: "Coast Guard Expert",
        trustScore: 98,
        location: "Kochi"
      },
      type: "oil-spill",
      title: "Oil spill cleanup successful at Kochi harbor",
      description: "Thanks to quick community reporting, we contained the oil spill within 3 hours. Special recognition to local volunteers who helped with cleanup operations.",
      image: "/api/placeholder/400/200",
      timestamp: "5 hours ago",
      location: "Kochi Harbor",
      severity: "resolved",
      status: "official",
      likes: 89,
      comments: 23,
      shares: 34,
      views: 567,
      isLiked: true,
      verificationDetails: {
        aiScore: 95,
        communityVotes: 45,
        officialVerified: true
      }
    },
    {
      id: 3,
      author: {
        name: "Dr. Meera Nair",
        avatar: "/api/placeholder/40/40",
        badge: "Marine Expert",
        trustScore: 96,
        location: "Goa"
      },
      type: "marine-life",
      title: "Massive fish die-off in Mandovi River",
      description: "Unusual algae bloom causing oxygen depletion. Collecting samples for analysis. Advising locals to avoid fishing in this area until further notice.",
      image: "/api/placeholder/400/200",
      timestamp: "8 hours ago",
      location: "Mandovi River, Goa",
      severity: "high",
      status: "investigating",
      likes: 56,
      comments: 19,
      shares: 12,
      views: 234,
      isLiked: false,
      verificationDetails: {
        aiScore: 92,
        communityVotes: 28,
        officialVerified: false
      }
    },
    {
      id: 4,
      author: {
        name: "Fisherman's Association",
        avatar: "/api/placeholder/40/40",
        badge: "Community Leader",
        trustScore: 87,
        location: "Chennai"
      },
      type: "cyclone",
      title: "Cyclone Vayu update: All boats safely returned",
      description: "Following early warning system alerts, all 156 fishing boats have returned safely to harbor. Weather stations confirm cyclone trajectory moving away from coast.",
      timestamp: "12 hours ago",
      location: "Marina Beach, Chennai",
      severity: "low",
      status: "resolved",
      likes: 134,
      comments: 45,
      shares: 67,
      views: 891,
      isLiked: true,
      verificationDetails: {
        aiScore: 97,
        communityVotes: 67,
        officialVerified: true
      }
    }
  ];

  const topContributors = [
    {
      name: "Priya Sharma",
      avatar: "/api/placeholder/32/32",
      reports: 89,
      trustScore: 94,
      badge: "Ocean Guardian"
    },
    {
      name: "Captain Rajesh",
      avatar: "/api/placeholder/32/32",
      reports: 156,
      trustScore: 98,
      badge: "Coast Guard Expert"
    },
    {
      name: "Dr. Meera Nair",
      avatar: "/api/placeholder/32/32",
      reports: 67,
      trustScore: 96,
      badge: "Marine Expert"
    },
    {
      name: "Coastal Watch",
      avatar: "/api/placeholder/32/32",
      reports: 234,
      trustScore: 92,
      badge: "Community Leader"
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "destructive";
      case "medium": return "warning";
      case "low": return "success";
      case "resolved": return "secondary";
      default: return "secondary";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified": return "success";
      case "investigating": return "warning";
      case "official": return "primary";
      case "resolved": return "secondary";
      default: return "secondary";
    }
  };

  const filteredPosts = communityPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterType === "all" || post.type === filterType;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h1 className="text-4xl font-bold text-primary mb-4">Community Feed</h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Connect with ocean guardians, share reports, and build stronger coastal communities together
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Search and Filters */}
          <Card className="shadow-card">
            <CardContent className="p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search community posts..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger className="w-full sm:w-48">
                    <SelectValue placeholder="Filter by type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="tsunami">Tsunami</SelectItem>
                    <SelectItem value="cyclone">Cyclone</SelectItem>
                    <SelectItem value="oil-spill">Oil Spill</SelectItem>
                    <SelectItem value="marine-life">Marine Life</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Tabs */}
          <Tabs value={selectedTab} onValueChange={setSelectedTab}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="recent">Recent</TabsTrigger>
              <TabsTrigger value="trending">Trending</TabsTrigger>
              <TabsTrigger value="verified">Verified</TabsTrigger>
              <TabsTrigger value="emergency">Emergency</TabsTrigger>
            </TabsList>

            <TabsContent value={selectedTab} className="space-y-6 mt-6">
              {/* Community Posts */}
              {filteredPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="shadow-card hover:shadow-wave transition-wave">
                    <CardContent className="p-6">
                      {/* Post Header */}
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <Avatar>
                            <AvatarImage src={post.author.avatar} alt={post.author.name} />
                            <AvatarFallback>{post.author.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <div className="flex items-center space-x-2">
                              <h3 className="font-semibold">{post.author.name}</h3>
                              <Badge variant="secondary" className="text-xs">
                                {post.author.badge}
                              </Badge>
                              <div className="flex items-center text-xs text-muted-foreground">
                                <Star className="h-3 w-3 mr-1 text-warning" />
                                {post.author.trustScore}%
                              </div>
                            </div>
                            <div className="flex items-center text-xs text-muted-foreground space-x-2">
                              <MapPin className="h-3 w-3" />
                              <span>{post.author.location}</span>
                              <span>•</span>
                              <Clock className="h-3 w-3" />
                              <span>{post.timestamp}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant={getSeverityColor(post.severity)}>
                            {post.severity}
                          </Badge>
                          <Badge variant={getStatusColor(post.status)}>
                            {post.status}
                          </Badge>
                        </div>
                      </div>

                      {/* Post Content */}
                      <div className="space-y-4">
                        <div>
                          <h2 className="text-lg font-semibold mb-2">{post.title}</h2>
                          <p className="text-muted-foreground">{post.description}</p>
                        </div>

                        {post.image && (
                          <div className="rounded-lg overflow-hidden">
                            <img 
                              src={post.image} 
                              alt="Post attachment"
                              className="w-full h-48 object-cover"
                            />
                          </div>
                        )}

                        {/* Location */}
                        <div className="flex items-center text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4 mr-1" />
                          {post.location}
                        </div>

                        {/* Verification Status */}
                        {post.verificationDetails && (
                          <div className="bg-muted/50 rounded-lg p-3">
                            <h4 className="font-medium text-sm mb-2 flex items-center">
                              <CheckCircle className="h-4 w-4 mr-2 text-success" />
                              Verification Status
                            </h4>
                            <div className="grid grid-cols-3 gap-4 text-xs">
                              <div>
                                <span className="font-medium">AI Score:</span>
                                <p className="text-muted-foreground">{post.verificationDetails.aiScore}%</p>
                              </div>
                              <div>
                                <span className="font-medium">Community:</span>
                                <p className="text-muted-foreground">{post.verificationDetails.communityVotes} votes</p>
                              </div>
                              <div>
                                <span className="font-medium">Official:</span>
                                <p className="text-muted-foreground">
                                  {post.verificationDetails.officialVerified ? "Verified" : "Pending"}
                                </p>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Post Actions */}
                        <div className="flex items-center justify-between pt-4 border-t border-border">
                          <div className="flex items-center space-x-6">
                            <Button
                              variant="ghost"
                              size="sm"
                              className={`text-muted-foreground hover:text-primary ${
                                post.isLiked ? 'text-destructive' : ''
                              }`}
                            >
                              <Heart className={`h-4 w-4 mr-2 ${post.isLiked ? 'fill-current' : ''}`} />
                              {post.likes}
                            </Button>
                            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                              <MessageCircle className="h-4 w-4 mr-2" />
                              {post.comments}
                            </Button>
                            <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                              <Share2 className="h-4 w-4 mr-2" />
                              {post.shares}
                            </Button>
                          </div>
                          <div className="flex items-center text-xs text-muted-foreground">
                            <Eye className="h-3 w-3 mr-1" />
                            {post.views} views
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </TabsContent>
          </Tabs>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Stats */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <Users className="h-5 w-5 mr-2" />
                Community Stats
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-primary">2.4K</div>
                  <div className="text-xs text-muted-foreground">Active Members</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-secondary">156</div>
                  <div className="text-xs text-muted-foreground">Reports Today</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-success">94%</div>
                  <div className="text-xs text-muted-foreground">Accuracy Rate</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-accent">5.2K</div>
                  <div className="text-xs text-muted-foreground">Lives Protected</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Top Contributors */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <Award className="h-5 w-5 mr-2 text-accent" />
                Top Contributors
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {topContributors.map((contributor, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <Avatar className="h-8 w-8">
                          <AvatarImage src={contributor.avatar} alt={contributor.name} />
                          <AvatarFallback className="text-xs">{contributor.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        {index < 3 && (
                          <div className={`absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-xs font-bold ${
                            index === 0 ? 'bg-warning text-warning-foreground' :
                            index === 1 ? 'bg-muted text-muted-foreground' :
                            'bg-accent text-accent-foreground'
                          }`}>
                            {index + 1}
                          </div>
                        )}
                      </div>
                      <div>
                        <div className="font-medium text-sm">{contributor.name}</div>
                        <div className="text-xs text-muted-foreground">{contributor.reports} reports</div>
                      </div>
                    </div>
                    <div className="flex items-center text-xs">
                      <Star className="h-3 w-3 mr-1 text-warning" />
                      {contributor.trustScore}%
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Emergency Contacts */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <AlertTriangle className="h-5 w-5 mr-2 text-destructive" />
                Emergency Contacts
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="destructive" className="w-full alert-pulse">
                <AlertTriangle className="h-4 w-4 mr-2" />
                Report Emergency
              </Button>
              <div className="text-sm space-y-2">
                <div className="flex justify-between">
                  <span>Coast Guard:</span>
                  <span className="font-mono">1554</span>
                </div>
                <div className="flex justify-between">
                  <span>Emergency:</span>
                  <span className="font-mono">112</span>
                </div>
                <div className="flex justify-between">
                  <span>Police:</span>
                  <span className="font-mono">100</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Community;