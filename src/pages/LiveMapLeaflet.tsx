import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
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
  Clock,
  X
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Fix for default markers in Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const LiveMapLeaflet = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const [mapMode, setMapMode] = useState("satellite");
  const [selectedHazard, setSelectedHazard] = useState<any>(null);
  const [filters, setFilters] = useState({
    tsunami: true,
    cyclone: true,
    flood: true,
    oilSpill: true,
    severity: [1, 3] // Low to High
  });

  // Mock hazard data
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
      case "high": return "#dc2626";
      case "medium": return "#ea580c";
      case "low": return "#059669";
      default: return "#6b7280";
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

  // Initialize map
  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Create map instance
    const map = L.map(mapRef.current).setView([15.0, 77.0], 6);

    // Add tile layer
    const satelliteLayer = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: '&copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
      }
    );

    const terrainLayer = L.tileLayer(
      'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
      {
        attribution: 'Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, <a href="http://viewfinderpanoramas.org">SRTM</a> | Map style: &copy; <a href="https://opentopomap.org">OpenTopoMap</a> (<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC-BY-SA</a>)'
      }
    );

    // Set initial layer
    satelliteLayer.addTo(map);

    // Store layer references
    (map as any)._satelliteLayer = satelliteLayer;
    (map as any)._terrainLayer = terrainLayer;

    mapInstanceRef.current = map;

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update map mode
  useEffect(() => {
    if (!mapInstanceRef.current) return;

    const map = mapInstanceRef.current;
    const satelliteLayer = (map as any)._satelliteLayer;
    const terrainLayer = (map as any)._terrainLayer;

    // Remove current layer
    map.eachLayer((layer) => {
      if (layer === satelliteLayer || layer === terrainLayer) {
        map.removeLayer(layer);
      }
    });

    // Add new layer
    if (mapMode === "satellite") {
      satelliteLayer.addTo(map);
    } else {
      terrainLayer.addTo(map);
    }
  }, [mapMode]);

  // Add hazard markers
  useEffect(() => {
    if (!mapInstanceRef.current) return;

    const map = mapInstanceRef.current;

    // Clear existing markers
    map.eachLayer((layer) => {
      if (layer instanceof L.Marker) {
        map.removeLayer(layer);
      }
    });

    // Add hazard markers
    hazards.forEach((hazard) => {
      if (!filters[hazard.type as keyof typeof filters]) return;

      const severityLevel = hazard.severity === 'high' ? 3 : hazard.severity === 'medium' ? 2 : 1;
      if (severityLevel < filters.severity[0] || severityLevel > filters.severity[1]) return;

      const color = getSeverityColor(hazard.severity);
      
      // Create custom icon
      const customIcon = L.divIcon({
        className: 'custom-marker',
        html: `
          <div style="
            width: 24px;
            height: 24px;
            background-color: ${color};
            border: 2px solid white;
            border-radius: 50%;
            box-shadow: 0 2px 4px rgba(0,0,0,0.3);
            position: relative;
          ">
            <div style="
              width: 6px;
              height: 6px;
              background-color: white;
              border-radius: 50%;
              position: absolute;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%);
              animation: pulse 2s infinite;
            "></div>
          </div>
        `,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
      });

      const marker = L.marker([hazard.lat, hazard.lng], { icon: customIcon })
        .addTo(map)
        .on('click', () => {
          setSelectedHazard(hazard);
        });

      // Add popup
      marker.bindPopup(`
        <div style="min-width: 200px;">
          <h3 style="margin: 0 0 8px 0; font-weight: bold;">${hazard.title}</h3>
          <p style="margin: 0 0 8px 0; color: #666;">${hazard.description}</p>
          <div style="display: flex; gap: 8px; margin-bottom: 8px;">
            <span style="background: ${color}; color: white; padding: 2px 6px; border-radius: 4px; font-size: 12px;">
              ${hazard.severity}
            </span>
            <span style="background: #f0f0f0; padding: 2px 6px; border-radius: 4px; font-size: 12px;">
              ${hazard.status}
            </span>
          </div>
          <div style="font-size: 12px; color: #666;">
            <div>Reports: ${hazard.reports}</div>
            <div>Verified: ${hazard.verifiedAt}</div>
          </div>
        </div>
      `);
    });
  }, [filters, hazards]);

  return (
    <div className="h-screen flex bg-background">
      {/* Map Controls Sidebar */}
      <div className="w-80 border-r border-border bg-card overflow-y-auto">
        <div className="p-4 space-y-6">
          {/* Header */}
          <div>
            <h2 className="text-2xl font-bold text-primary mb-2">Live Ocean Map</h2>
            <p className="text-sm text-muted-foreground">
              Real-time hazard monitoring with Leaflet integration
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
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1"
                  onClick={() => mapInstanceRef.current?.zoomIn()}
                >
                  <ZoomIn className="h-4 w-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1"
                  onClick={() => mapInstanceRef.current?.zoomOut()}
                >
                  <ZoomOut className="h-4 w-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1"
                  onClick={() => mapInstanceRef.current?.setView([15.0, 77.0], 6)}
                >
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
                    onClick={() => {
                      setSelectedHazard(hazard);
                      mapInstanceRef.current?.setView([hazard.lat, hazard.lng], 10);
                    }}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-sm leading-tight">{hazard.title}</h4>
                      <Badge 
                        style={{ backgroundColor: getSeverityColor(hazard.severity) }}
                        className="text-xs text-white"
                      >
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
        <div ref={mapRef} className="w-full h-full" />

        {/* Map Legend */}
        <div className="absolute bottom-4 left-4 bg-card/90 backdrop-blur-sm rounded-lg p-4 shadow-card">
          <h4 className="font-medium mb-2 flex items-center">
            <Info className="h-4 w-4 mr-2" />
            Legend
          </h4>
          <div className="space-y-2 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded-full" style={{ backgroundColor: getSeverityColor('high') }}></div>
              <span>High Risk</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded-full" style={{ backgroundColor: getSeverityColor('medium') }}></div>
              <span>Medium Risk</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 rounded-full" style={{ backgroundColor: getSeverityColor('low') }}></div>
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
                <X className="h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Badge 
                  style={{ backgroundColor: getSeverityColor(selectedHazard.severity) }}
                  className="text-white"
                >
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

      {/* Add pulse animation styles */}
      <style>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }
      `}</style>
    </div>
  );
};

export default LiveMapLeaflet;