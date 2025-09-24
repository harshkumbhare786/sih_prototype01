import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Shield, 
  Users, 
  MapPin, 
  Smartphone,
  Globe,
  Award,
  ArrowRight,
  Play,
  CheckCircle,
  AlertTriangle,
  Waves,
  Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const Home = () => {
  const features = [
    {
      icon: Smartphone,
      title: "Multi-Channel Reporting",
      description: "Report hazards via web, mobile, WhatsApp, or voice calls"
    },
    {
      icon: Shield,
      title: "AI-Powered Validation",
      description: "Advanced AI detects fake reports and ensures data accuracy"
    },
    {
      icon: MapPin,
      title: "Real-Time Mapping",
      description: "Live hazard visualization with digital twin technology"
    },
    {
      icon: Users,
      title: "Community Network",
      description: "Connect with local guardians and emergency responders"
    },
    {
      icon: Globe,
      title: "Multilingual Support",
      description: "Available in 10+ Indian languages for wider accessibility"
    },
    {
      icon: Award,
      title: "Gamified Experience",
      description: "Earn badges and climb leaderboards for verified reports"
    }
  ];

  const stats = [
    { label: "Active Users", value: "50K+", color: "primary" },
    { label: "Reports Verified", value: "12K+", color: "success" },
    { label: "Lives Protected", value: "500K+", color: "secondary" },
    { label: "Response Time", value: "<5min", color: "accent" }
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Coastal Resident, Mumbai",
      content: "OceanGuard helped us prepare for the cyclone 2 hours before official warnings. Saved our fishing boats!",
      rating: 5
    },
    {
      name: "Captain Rajesh Kumar",
      role: "Indian Coast Guard",
      content: "The real-time data from citizen reports has improved our emergency response by 40%.",
      rating: 5
    },
    {
      name: "Dr. Meera Nair",
      role: "Marine Biologist",
      content: "The AI validation system is impressive. 95% accuracy in filtering genuine environmental threats.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden gradient-ocean text-primary-foreground">
        <div className="absolute inset-0 wave-animation opacity-20" />
        <div className="container mx-auto px-4 py-20 relative">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <Badge className="mb-6 bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30">
              🌊 Powered by AI & Community Intelligence
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              Protect Our Oceans
              <br />
              <span className="text-4xl md:text-6xl">Together</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90 max-w-3xl mx-auto leading-relaxed">
              Join India's largest crowdsourced ocean hazard reporting platform. 
              Help save lives, protect marine ecosystems, and build resilient coastal communities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                asChild 
                size="lg" 
                className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 shadow-ocean px-8 py-4 text-lg"
              >
                <Link to="/dashboard">
                  Start Reporting
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-primary-foreground/30 text-black hover:bg-primary-foreground/10 px-8 py-4 text-lg"
              >
                <Play className="mr-2 h-5 w-5" />
                Watch Demo
              </Button>
            </div>
          </motion.div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 opacity-30">
          <Waves className="h-16 w-16 text-primary-foreground animate-bounce" />
        </div>
        <div className="absolute bottom-20 right-10 opacity-30">
          <Shield className="h-20 w-20 text-primary-foreground marker-bounce" />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className={`text-4xl font-bold text-${stat.color} mb-2`}>
                  {stat.value}
                </div>
                <div className="text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <Badge className="mb-4">🚀 Advanced Features</Badge>
            <h2 className="text-4xl font-bold text-primary mb-4">
              Everything You Need to Report & Respond
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our comprehensive platform combines cutting-edge AI, real-time data, 
              and community intelligence to create the most effective ocean safety network.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full ocean-glow hover:shadow-wave transition-wave group">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-smooth">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Section */}
      <section className="py-16 gradient-alert text-destructive-foreground">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="text-center max-w-4xl mx-auto"
          >
            <AlertTriangle className="h-16 w-16 mx-auto mb-6 alert-pulse" />
            <h2 className="text-4xl font-bold mb-4">
              Emergency? Report Immediately
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Every second counts in ocean emergencies. Our AI-powered system 
              processes reports in under 30 seconds and alerts authorities instantly.
            </p>
            <Button 
              asChild 
              size="lg" 
              className="bg-destructive-foreground text-destructive hover:bg-destructive-foreground/90 px-8 py-4 text-lg font-semibold"
            >
              <Link to="/report">
                <Zap className="mr-2 h-5 w-5" />
                Report Emergency Now
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <Badge className="mb-4">💬 Community Voices</Badge>
            <h2 className="text-4xl font-bold text-primary mb-4">
              Trusted by Ocean Communities
            </h2>
            <p className="text-xl text-muted-foreground">
              See how OceanGuard is making a difference across India's coastline
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full shadow-card">
                  <CardContent className="p-6">
                    <div className="flex mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <CheckCircle key={i} className="h-5 w-5 text-success mr-1" />
                      ))}
                    </div>
                    <p className="text-muted-foreground mb-6 italic">
                      "{testimonial.content}"
                    </p>
                    <div>
                      <div className="font-semibold text-foreground">
                        {testimonial.name}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-surface">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-4xl font-bold text-primary mb-6">
              Ready to Become an Ocean Guardian?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join thousands of citizens, authorities, and organizations working together 
              to protect our marine ecosystems and coastal communities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="px-8 py-4 text-lg">
                <Link to="/dashboard">
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="px-8 py-4 text-lg">
                <Link to="/community">
                  Join Community
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;