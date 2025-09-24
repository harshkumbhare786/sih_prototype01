import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { 
  MapPin, 
  AlertTriangle, 
  Filter, 
  Layers,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Satellite,
  Navigation,
  Info,
  Users,
  Clock
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const LiveMap = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [mapMode, setMapMode] = useState("satellite");
  const [selectedHazard, setSelectedHazard] = useState<any>(null);
  const [filters, setFilters] = useState({
    tsunami: true,
    cyclone: true,
    flood: true,
    oilSpill: true,
    severity: [1, 3] // Low to High
  });

  // Mock hazard data - in real app this would come from API
  const hazards = [
    {
      id: 1,
      type: "tsunami",
      severity: "high",
      lat: 13.0827,
      lng: 80.2707,
      title: "Tsunami Warning - Bay of Bengal",
      description: "Seismic activity detected, 8.2 magnitude earthquake",
      status: "active",
      reports: 45,
      verifiedAt: "2 hours ago",
      estimatedAffected: "500K people"
    },
    {
      id: 2,
      type: "oil-spill",
      severity: "medium",
      lat: 19.0760,
      lng: 72.8777,
      title: "Oil Spill - Mumbai Coast",
      description: "Tanker leak reported near shipping lane",
      status: "investigating",
      reports: 12,
      verifiedAt: "5 hours ago",
      estimatedAffected: "Marine life"
    },
    {
      id: 3,
      type: "cyclone",
      severity: "high",
      lat: 11.0168,
      lng: 76.9558,
      title: "Cyclone Vayu - Arabian Sea",
      description: "Category 3 cyclone approaching coast",
      status: "active",
      reports: 78,
      verifiedAt: "1 hour ago",
      estimatedAffected: "2M people"
    },
    {
      id: 4,
      type: "flood",
      severity: "low",
      lat: 9.9312,
      lng: 76.2673,
      title: "Coastal Flooding - Kerala",
      description: "High tide causing minor flooding",
      status: "monitoring",
      reports: 8,
      verifiedAt: "3 hours ago",
      estimatedAffected: "10K people"
    }
  ];

  const hazardTypes = [
    { id: "tsunami", label: "Tsunami", color: "destructive", count: 3 },
    { id: "cyclone", label: "Cyclone", color: "warning", count: 5 },
    { id: "flood", label: "Coastal Flood", color: "secondary", count: 12 },
    { id: "oilSpill", label: "Oil Spill", color: "accent", count: 2 }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high": return "destructive";
      case "medium": return "warning";
      case "low": return "success";
      default: return "secondary";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "destructive";
      case "investigating": return "warning";
      case "monitoring": return "secondary";
      case "resolved": return "success";
      default: return "secondary";
    }
  };

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Update hazard data in real implementation
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-screen flex bg-background">
      {/* Map Controls Sidebar */}
      <div className="w-80 border-r border-border bg-card overflow-y-auto">
        <div className="p-4 space-y-6">
          {/* Header */}
          <div>
            <h2 className="text-2xl font-bold text-primary mb-2">Live Ocean Map</h2>
            <p className="text-sm text-muted-foreground">
              Real-time hazard monitoring and visualization
            </p>
          </div>

          {/* Map Controls */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <Layers className="h-5 w-5 mr-2" />
                Map Controls
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Tabs value={mapMode} onValueChange={setMapMode}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="satellite">
                    <Satellite className="h-4 w-4 mr-2" />
                    Satellite
                  </TabsTrigger>
                  <TabsTrigger value="terrain">
                    <Navigation className="h-4 w-4 mr-2" />
                    Terrain
                  </TabsTrigger>
                </TabsList>
              </Tabs>

              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <ZoomIn className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <ZoomOut className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <RotateCcw className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Filters */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="text-lg flex items-center">
                <Filter className="h-5 w-5 mr-2" />
                Hazard Filters
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {hazardTypes.map((type) => (
                <div key={type.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id={type.id}
                      checked={filters[type.id as keyof typeof filters] as boolean}
                      onCheckedChange={(checked) =>
                        setFilters(prev => ({ ...prev, [type.id]: checked }))
                      }
                    />
                    <label htmlFor={type.id} className="text-sm font-medium">
                      {type.label}
                    </label>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {type.count}
                  </Badge>
                </div>
              ))}

              <div className="space-y-2">
                <label className="text-sm font-medium">Severity Level</label>
                <Slider
                  value={filters.severity}
                  onValueChange={(value) => setFilters(prev => ({ ...prev, severity: value }))}
                  max={3}
                  min={1}
                  step={1}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Low</span>
                  <span>Medium</span>
                  <span>High</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Active Hazards List */}
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="text-lg flex items-center justify-between">
                <span className="flex items-center">
                  <AlertTriangle className="h-5 w-5 mr-2 text-warning" />
                  Active Hazards
                </span>
                <Badge variant="destructive">{hazards.length}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {hazards.map((hazard) => (
                  <motion.div
                    key={hazard.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-3 rounded-lg border cursor-pointer transition-smooth ${
                      selectedHazard?.id === hazard.id
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50'
                    }`}
                    onClick={() => setSelectedHazard(hazard)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-sm leading-tight">{hazard.title}</h4>
                      <Badge variant={getSeverityColor(hazard.severity)} className="text-xs">
                        {hazard.severity}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mb-3">
                      {hazard.description}
                    </p>
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center space-x-2">
                        <Users className="h-3 w-3" />
                        <span>{hazard.reports} reports</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>{hazard.verifiedAt}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Map Area */}
      <div className="flex-1 relative">
        {/* Map Container */}
        <div 
          ref={mapRef} 
          className="w-full h-full bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900 dark:to-blue-800 relative overflow-hidden"
        >
          {/* Map Placeholder - In real app, integrate with Leaflet/Mapbox */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center p-8 bg-card/80 backdrop-blur-sm rounded-lg shadow-card">
              <Navigation className="h-16 w-16 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold text-primary mb-2">Interactive Ocean Map</h3>
              <p className="text-muted-foreground max-w-md">
                Real-time hazard visualization with digital twin technology. 
                Integration with Leaflet/Mapbox for production deployment.
              </p>
            </div>
          </div>

          {/* Map Markers Simulation */}
          {hazards.map((hazard, index) => (
            <motion.div
              key={hazard.id}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: index * 0.2 }}
              className={`absolute w-8 h-8 rounded-full border-2 border-white shadow-lg cursor-pointer marker-bounce ${
                hazard.severity === 'high' ? 'bg-destructive' :
                hazard.severity === 'medium' ? 'bg-warning' : 'bg-success'
              }`}
              style={{
                left: `${30 + index * 15}%`,
                top: `${40 + index * 10}%`
              }}
              onClick={() => setSelectedHazard(hazard)}
            >
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-destructive rounded-full animate-pulse" />
            </motion.div>
          ))}

          {/* Map Legend */}
          <div className="absolute bottom-4 left-4 bg-card/90 backdrop-blur-sm rounded-lg p-4 shadow-card">
            <h4 className="font-medium mb-2 flex items-center">
              <Info className="h-4 w-4 mr-2" />
              Legend
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded-full bg-destructive"></div>
                <span>High Risk</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded-full bg-warning"></div>
                <span>Medium Risk</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 rounded-full bg-success"></div>
                <span>Low Risk</span>
              </div>
            </div>
          </div>

          {/* Live Update Indicator */}
          <div className="absolute top-4 right-4 bg-card/90 backdrop-blur-sm rounded-lg px-3 py-2 shadow-card">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 rounded-full bg-success animate-pulse"></div>
              <span className="text-sm font-medium">Live Updates</span>
            </div>
          </div>
        </div>

        {/* Hazard Detail Panel */}
        {selectedHazard && (
          <motion.div
            initial={{ x: 300, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="absolute top-4 right-16 w-80 bg-card/95 backdrop-blur-sm rounded-lg shadow-wave p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="font-bold text-lg">{selectedHazard.title}</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedHazard(null)}
              >
                ×
              </Button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Badge variant={getSeverityColor(selectedHazard.severity)}>
                  {selectedHazard.severity} Risk
                </Badge>
                <Badge variant={getStatusColor(selectedHazard.status)}>
                  {selectedHazard.status}
                </Badge>
              </div>

              <p className="text-muted-foreground text-sm">
                {selectedHazard.description}
              </p>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">Reports:</span>
                  <p className="text-muted-foreground">{selectedHazard.reports}</p>
                </div>
                <div>
                  <span className="font-medium">Verified:</span>
                  <p className="text-muted-foreground">{selectedHazard.verifiedAt}</p>
                </div>
                <div className="col-span-2">
                  <span className="font-medium">Estimated Affected:</span>
                  <p className="text-muted-foreground">{selectedHazard.estimatedAffected}</p>
                </div>
              </div>

              <div className="flex gap-2">
                <Button size="sm" className="flex-1">
                  View Details
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  Share Alert
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default LiveMap;