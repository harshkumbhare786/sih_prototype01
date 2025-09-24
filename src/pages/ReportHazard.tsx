import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { useDropzone } from "react-dropzone";
import { 
  MapPin, 
  Camera, 
  Mic, 
  Upload, 
  AlertTriangle,
  CheckCircle,
  X,
  Loader2,
  Waves,
  Wind,
  Zap,
  Droplets,
  Ship,
  Fish
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";

const ReportHazard = () => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    hazardType: "",
    severity: "",
    location: "",
    coordinates: { lat: "", lng: "" },
    description: "",
    contactInfo: "",
    isEmergency: false,
    files: [] as File[]
  });

  const hazardTypes = [
    { id: "tsunami", label: "Tsunami", icon: Waves, color: "destructive" },
    { id: "cyclone", label: "Cyclone", icon: Wind, color: "warning" },
    { id: "flood", label: "Coastal Flood", icon: Droplets, color: "secondary" },
    { id: "oil-spill", label: "Oil Spill", icon: Zap, color: "destructive" },
    { id: "ship-accident", label: "Ship Accident", icon: Ship, color: "warning" },
    { id: "marine-pollution", label: "Marine Pollution", icon: Fish, color: "accent" }
  ];

  const severityLevels = [
    { value: "low", label: "Low Risk", color: "success", description: "Minor concern, no immediate danger" },
    { value: "medium", label: "Medium Risk", color: "warning", description: "Moderate risk, caution advised" },
    { value: "high", label: "High Risk", color: "destructive", description: "Significant danger, immediate attention needed" },
    { value: "critical", label: "Critical", color: "destructive", description: "Life-threatening emergency" }
  ];

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFormData(prev => ({
      ...prev,
      files: [...prev.files, ...acceptedFiles]
    }));
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp'],
      'video/*': ['.mp4', '.webm', '.mov'],
      'audio/*': ['.mp3', '.wav', '.m4a']
    },
    maxSize: 50 * 1024 * 1024 // 50MB
  });

  const removeFile = (index: number) => {
    setFormData(prev => ({
      ...prev,
      files: prev.files.filter((_, i) => i !== index)
    }));
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData(prev => ({
            ...prev,
            coordinates: {
              lat: position.coords.latitude.toString(),
              lng: position.coords.longitude.toString()
            }
          }));
          toast({
            title: "Location captured",
            description: "GPS coordinates have been added to your report."
          });
        },
        (error) => {
          toast({
            title: "Location error",
            description: "Unable to get your location. Please enter manually.",
            variant: "destructive"
          });
        }
      );
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setUploadProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 200);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Report submitted successfully!",
        description: "Your hazard report has been received and is being verified by our AI system."
      });
      // Reset form or redirect
    }, 2000);
  };

  const nextStep = () => {
    if (step < 3) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-4xl">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <h1 className="text-4xl font-bold text-primary mb-4">Report Ocean Hazard</h1>
        <p className="text-xl text-muted-foreground">
          Help protect coastal communities by reporting marine hazards
        </p>
      </motion.div>

      {/* Progress Indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {[1, 2, 3].map((num) => (
            <div key={num} className="flex items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                step >= num ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
              }`}>
                {num}
              </div>
              {num < 3 && (
                <div className={`flex-1 h-1 mx-4 ${
                  step > num ? 'bg-primary' : 'bg-muted'
                }`} />
              )}
            </div>
          ))}
        </div>
        <div className="text-center text-sm text-muted-foreground">
          {step === 1 && "Basic Information"}
          {step === 2 && "Location & Evidence"}
          {step === 3 && "Review & Submit"}
        </div>
      </div>

      {/* Step 1: Basic Information */}
      {step === 1 && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertTriangle className="h-5 w-5 mr-2 text-warning" />
                Hazard Type
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {hazardTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setFormData(prev => ({ ...prev, hazardType: type.id }))}
                    className={`p-4 rounded-lg border-2 transition-smooth text-left ${
                      formData.hazardType === type.id
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <type.icon className={`h-6 w-6 text-${type.color}`} />
                      <span className="font-medium">{type.label}</span>
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Severity Level</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {severityLevels.map((level) => (
                  <button
                    key={level.value}
                    onClick={() => setFormData(prev => ({ ...prev, severity: level.value }))}
                    className={`w-full p-4 rounded-lg border-2 transition-smooth text-left ${
                      formData.severity === level.value
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <Badge className={`mb-2 bg-${level.color}/10 text-${level.color} border-${level.color}/20`}>
                          {level.label}
                        </Badge>
                        <p className="text-sm text-muted-foreground">{level.description}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Description</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="description">Describe the hazard in detail</Label>
                <Textarea
                  id="description"
                  placeholder="Provide detailed information about what you observed, when it occurred, and any immediate impacts..."
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  className="min-h-[120px]"
                />
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="emergency"
                  checked={formData.isEmergency}
                  onCheckedChange={(checked) => 
                    setFormData(prev => ({ ...prev, isEmergency: checked as boolean }))
                  }
                />
                <Label htmlFor="emergency" className="text-destructive font-medium">
                  This is an emergency requiring immediate response
                </Label>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Step 2: Location & Evidence */}
      {step === 2 && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapPin className="h-5 w-5 mr-2 text-secondary" />
                Location Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="location">Location Description</Label>
                <Input
                  id="location"
                  placeholder="e.g., Marina Beach, Chennai"
                  value={formData.location}
                  onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="latitude">Latitude</Label>
                  <Input
                    id="latitude"
                    placeholder="13.0544"
                    value={formData.coordinates.lat}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      coordinates: { ...prev.coordinates, lat: e.target.value }
                    }))}
                  />
                </div>
                <div>
                  <Label htmlFor="longitude">Longitude</Label>
                  <Input
                    id="longitude"
                    placeholder="80.2507"
                    value={formData.coordinates.lng}
                    onChange={(e) => setFormData(prev => ({
                      ...prev,
                      coordinates: { ...prev.coordinates, lng: e.target.value }
                    }))}
                  />
                </div>
                <div className="flex items-end">
                  <Button onClick={getCurrentLocation} className="w-full">
                    <MapPin className="h-4 w-4 mr-2" />
                    Get Current Location
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Upload className="h-5 w-5 mr-2 text-accent" />
                Upload Evidence
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div
                {...getRootProps()}
                className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-smooth ${
                  isDragActive ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50'
                }`}
              >
                <input {...getInputProps()} />
                <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                {isDragActive ? (
                  <p className="text-primary">Drop files here...</p>
                ) : (
                  <div>
                    <p className="text-foreground font-medium mb-2">
                      Drag & drop files here, or click to select
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Support for images, videos, and audio files (max 50MB each)
                    </p>
                  </div>
                )}
              </div>

              {formData.files.length > 0 && (
                <div className="mt-6 space-y-3">
                  <h4 className="font-medium">Uploaded Files ({formData.files.length})</h4>
                  {formData.files.map((file, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                      <div className="flex items-center space-x-3">
                        {file.type.startsWith('image/') && <Camera className="h-5 w-5 text-primary" />}
                        {file.type.startsWith('video/') && <Camera className="h-5 w-5 text-secondary" />}
                        {file.type.startsWith('audio/') && <Mic className="h-5 w-5 text-accent" />}
                        <div>
                          <p className="font-medium text-sm">{file.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {(file.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFile(index)}
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Step 3: Review & Submit */}
      {step === 3 && (
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <Card className="shadow-card">
            <CardHeader>
              <CardTitle className="flex items-center">
                <CheckCircle className="h-5 w-5 mr-2 text-success" />
                Review Your Report
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-medium mb-2">Hazard Type</h4>
                  <Badge className="text-sm">
                    {hazardTypes.find(t => t.id === formData.hazardType)?.label || "Not selected"}
                  </Badge>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Severity</h4>
                  <Badge variant={formData.severity === 'high' || formData.severity === 'critical' ? 'destructive' : 'secondary'}>
                    {severityLevels.find(s => s.value === formData.severity)?.label || "Not selected"}
                  </Badge>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Location</h4>
                  <p className="text-sm text-muted-foreground">{formData.location || "Not provided"}</p>
                </div>
                <div>
                  <h4 className="font-medium mb-2">Files Attached</h4>
                  <p className="text-sm text-muted-foreground">{formData.files.length} files</p>
                </div>
              </div>

              {formData.description && (
                <div>
                  <h4 className="font-medium mb-2">Description</h4>
                  <p className="text-sm text-muted-foreground bg-muted p-3 rounded-lg">
                    {formData.description}
                  </p>
                </div>
              )}

              {formData.isEmergency && (
                <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
                  <div className="flex items-center">
                    <AlertTriangle className="h-5 w-5 text-destructive mr-2" />
                    <span className="font-medium text-destructive">Emergency Report</span>
                  </div>
                  <p className="text-sm text-destructive/80 mt-1">
                    This report will be prioritized and sent to emergency responders immediately.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="shadow-card">
            <CardHeader>
              <CardTitle>Contact Information (Optional)</CardTitle>
            </CardHeader>
            <CardContent>
              <div>
                <Label htmlFor="contact">Phone or Email</Label>
                <Input
                  id="contact"
                  placeholder="For follow-up if needed"
                  value={formData.contactInfo}
                  onChange={(e) => setFormData(prev => ({ ...prev, contactInfo: e.target.value }))}
                />
              </div>
            </CardContent>
          </Card>

          {isSubmitting && (
            <Card className="shadow-card">
              <CardContent className="p-6">
                <div className="text-center space-y-4">
                  <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto" />
                  <h4 className="font-medium">Submitting Your Report...</h4>
                  <Progress value={uploadProgress} className="w-full" />
                  <p className="text-sm text-muted-foreground">
                    AI is validating your report and notifying relevant authorities
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </motion.div>
      )}

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-8">
        <Button
          variant="outline"
          onClick={prevStep}
          disabled={step === 1 || isSubmitting}
        >
          Previous
        </Button>
        
        {step < 3 ? (
          <Button
            onClick={nextStep}
            disabled={
              (step === 1 && (!formData.hazardType || !formData.severity)) ||
              (step === 2 && !formData.location)
            }
          >
            Next
          </Button>
        ) : (
          <Button
            onClick={handleSubmit}
            disabled={isSubmitting}
            className={formData.isEmergency ? "bg-destructive hover:bg-destructive/90" : ""}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                {formData.isEmergency ? "Submit Emergency Report" : "Submit Report"}
                <CheckCircle className="h-4 w-4 ml-2" />
              </>
            )}
          </Button>
        )}
      </div>
    </div>
  );
};

export default ReportHazard;