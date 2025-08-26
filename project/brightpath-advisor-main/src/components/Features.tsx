import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Brain, 
  Route, 
  MapPin, 
  Calendar, 
  UserCheck, 
  ArrowRight,
  Lightbulb,
  Target,
  Users
} from "lucide-react";

const Features = () => {
  const features = [
    {
      icon: Brain,
      title: "Aptitude & Interest Assessment",
      description: "Take personalized quizzes to discover your strengths, interests, and ideal career paths based on scientific assessment.",
      color: "text-primary",
      bgColor: "bg-primary/10",
      link: "#quiz"
    },
    {
      icon: Route,
      title: "Course-to-Career Mapping",
      description: "Visualize clear pathways from specific degrees to career opportunities, salary expectations, and growth prospects.",
      color: "text-secondary",
      bgColor: "bg-secondary/10",
      link: "#mapping"
    },
    {
      icon: MapPin,
      title: "Government Colleges Directory",
      description: "Find nearby government colleges with course availability, cut-offs, facilities, and admission requirements.",
      color: "text-accent",
      bgColor: "bg-accent/10",
      link: "#colleges"
    },
    {
      icon: Calendar,
      title: "Timeline Tracker",
      description: "Never miss important dates with notifications for admissions, scholarships, exams, and counseling schedules.",
      color: "text-primary",
      bgColor: "bg-primary/10",
      link: "#timeline"
    },
    {
      icon: UserCheck,
      title: "AI Personalization",
      description: "Get tailored recommendations for courses, colleges, and career paths based on your unique profile and goals.",
      color: "text-secondary",
      bgColor: "bg-secondary/10",
      link: "#personalization"
    },
    {
      icon: Lightbulb,
      title: "Study Resources",
      description: "Access curated study materials, e-books, and preparation guides aligned with your chosen stream and goals.",
      color: "text-accent",
      bgColor: "bg-accent/10",
      link: "#resources"
    }
  ];

  return (
    <section id="features" className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Target className="h-4 w-4 mr-2" />
            Comprehensive Guidance Platform
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Everything You Need for{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Informed Decisions
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Our platform combines AI-powered assessment, comprehensive data, and personalized guidance 
            to help students navigate their educational journey with confidence.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <Card key={index} className="group hover:shadow-medium transition-all duration-300 hover:-translate-y-1 border-border bg-card">
                <CardHeader className="pb-4">
                  <div className={`w-12 h-12 ${feature.bgColor} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent className={`h-6 w-6 ${feature.color}`} />
                  </div>
                  <CardTitle className="text-xl text-foreground">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <CardDescription className="text-muted-foreground mb-4 leading-relaxed">
                    {feature.description}
                  </CardDescription>
                  <Button variant="ghost" size="sm" className="group/btn p-0 h-auto text-primary hover:text-primary-dark">
                    Learn More
                    <ArrowRight className="h-4 w-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="bg-gradient-hero rounded-2xl p-8 text-center shadow-large">
            <div className="max-w-2xl mx-auto">
              <h3 className="text-2xl sm:text-3xl font-bold text-primary-foreground mb-4">
                Ready to Discover Your Perfect Path?
              </h3>
              <p className="text-primary-foreground/80 mb-6">
                Join thousands of students who have successfully navigated their educational journey with our guidance.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/assessment">
                  <Button variant="secondary" size="lg" className="group w-full sm:w-auto">
                    <Users className="h-4 w-4 mr-2" />
                    Take Assessment
                    <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Button variant="outline" size="lg" className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/20">
                  Explore Colleges
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;