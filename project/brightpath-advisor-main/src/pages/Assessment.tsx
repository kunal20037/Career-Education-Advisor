import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle, 
  Brain, 
  BookOpen,
  Calculator,
  Palette,
  Users,
  Lightbulb,
  ArrowLeft,
  Target,
  Star,
  Award
} from "lucide-react";
import { Link } from "react-router-dom";

const Assessment = () => {
  const [currentSection, setCurrentSection] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<{ [key: string]: number }>({});
  const [showResults, setShowResults] = useState(false);

  const sections = [
    {
      title: "Interest Assessment",
      description: "Discover what activities and subjects genuinely excite you",
      icon: Brain,
      color: "text-primary",
      questions: [
        {
          id: "interest_1",
          question: "Which type of activities do you find most engaging?",
          options: [
            "Solving complex mathematical problems and logical puzzles",
            "Reading literature, writing stories, or analyzing texts",
            "Creating art, designing, or working with visual media",
            "Interacting with people and understanding human behavior"
          ]
        },
        {
          id: "interest_2",
          question: "What kind of environment do you thrive in?",
          options: [
            "Structured lab or research setting with clear methodologies",
            "Collaborative spaces with open discussions and debates",
            "Creative studios with freedom to express ideas",
            "Dynamic environments with constant human interaction"
          ]
        },
        {
          id: "interest_3",
          question: "Which subject area feels most natural to you?",
          options: [
            "Mathematics, Physics, and logical sciences",
            "Languages, Literature, and Social Studies",
            "Biology, Chemistry, and Natural Sciences",
            "Economics, Business Studies, and Commerce"
          ]
        }
      ]
    },
    {
      title: "Aptitude Assessment",
      description: "Evaluate your natural strengths and cognitive abilities",
      icon: Target,
      color: "text-secondary",
      questions: [
        {
          id: "aptitude_1",
          question: "How do you typically approach problem-solving?",
          options: [
            "Break down problems into logical steps and use data",
            "Consider multiple perspectives and seek consensus",
            "Think creatively and explore unconventional solutions",
            "Follow proven methods and systematic approaches"
          ]
        },
        {
          id: "aptitude_2",
          question: "What type of learning helps you understand concepts best?",
          options: [
            "Visual diagrams, formulas, and step-by-step processes",
            "Reading, discussion, and written explanations",
            "Hands-on experiments and practical demonstrations",
            "Case studies and real-world applications"
          ]
        },
        {
          id: "aptitude_3",
          question: "Which activities come most naturally to you?",
          options: [
            "Analyzing data patterns and mathematical calculations",
            "Explaining complex ideas in simple terms",
            "Observing details and making connections",
            "Organizing systems and managing processes"
          ]
        }
      ]
    },
    {
      title: "Career Aspirations",
      description: "Understand your long-term goals and preferred work style",
      icon: Award,
      color: "text-accent",
      questions: [
        {
          id: "career_1",
          question: "What type of impact do you want to make in your career?",
          options: [
            "Develop new technologies or scientific discoveries",
            "Influence society through education or policy",
            "Create meaningful art or design experiences",
            "Drive business growth and economic development"
          ]
        },
        {
          id: "career_2",
          question: "What work environment would you prefer?",
          options: [
            "Research labs, tech companies, or engineering firms",
            "Schools, government offices, or NGOs",
            "Studios, agencies, or cultural institutions",
            "Corporate offices, banks, or consulting firms"
          ]
        },
        {
          id: "career_3",
          question: "Which career progression appeals to you most?",
          options: [
            "Becoming a technical expert or research specialist",
            "Leading teams and making strategic decisions",
            "Building a creative portfolio and artistic reputation",
            "Climbing corporate ladder and managing businesses"
          ]
        }
      ]
    }
  ];

  const streamRecommendations = {
    science: {
      name: "Science Stream",
      icon: Calculator,
      color: "text-primary",
      bgColor: "bg-primary/10",
      description: "Perfect for analytical minds who love problem-solving and innovation",
      careers: ["Engineering", "Medicine", "Research", "Technology", "Biotechnology"],
      topCareers: [
        { name: "Computer Science Engineering", growth: "22%", salary: "₹8-25 LPA" },
        { name: "Medical Doctor", growth: "15%", salary: "₹12-50 LPA" },
        { name: "Data Scientist", growth: "35%", salary: "₹6-20 LPA" }
      ],
      skills: ["Analytical Thinking", "Problem Solving", "Research", "Technical Skills"]
    },
    commerce: {
      name: "Commerce Stream",
      icon: Users,
      color: "text-secondary",
      bgColor: "bg-secondary/10",
      description: "Ideal for business-minded and finance-oriented students",
      careers: ["Business", "Finance", "Economics", "Management", "Accounting"],
      topCareers: [
        { name: "Chartered Accountant", growth: "18%", salary: "₹6-15 LPA" },
        { name: "Investment Banking", growth: "12%", salary: "₹10-30 LPA" },
        { name: "Business Analyst", growth: "25%", salary: "₹5-18 LPA" }
      ],
      skills: ["Financial Analysis", "Strategic Thinking", "Communication", "Leadership"]
    },
    arts: {
      name: "Arts Stream",
      icon: Palette,
      color: "text-accent",
      bgColor: "bg-accent/10",
      description: "Great for creative and humanities-focused learners",
      careers: ["Literature", "Psychology", "Design", "Social Sciences", "Media"],
      topCareers: [
        { name: "Clinical Psychologist", growth: "20%", salary: "₹4-12 LPA" },
        { name: "UX/UI Designer", growth: "30%", salary: "₹5-16 LPA" },
        { name: "Content Strategist", growth: "28%", salary: "₹4-14 LPA" }
      ],
      skills: ["Creative Thinking", "Communication", "Empathy", "Cultural Understanding"]
    }
  };

  const handleAnswerSelect = (questionId: string, answerIndex: number) => {
    setAnswers({
      ...answers,
      [questionId]: answerIndex
    });
  };

  const nextQuestion = () => {
    const currentSectionQuestions = sections[currentSection].questions;
    if (currentQuestion < currentSectionQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else if (currentSection < sections.length - 1) {
      setCurrentSection(currentSection + 1);
      setCurrentQuestion(0);
    } else {
      setShowResults(true);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    } else if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
      setCurrentQuestion(sections[currentSection - 1].questions.length - 1);
    }
  };

  const calculateResult = () => {
    const scores = { science: 0, commerce: 0, arts: 0 };
    
    Object.entries(answers).forEach(([questionId, answer]) => {
      if (answer === 0) scores.science += 2;
      if (answer === 1) scores.arts += 2;
      if (answer === 2) scores.arts += 1;
      if (answer === 3) scores.commerce += 1;
    });

    const maxScore = Math.max(scores.science, scores.commerce, scores.arts);
    if (scores.science === maxScore) return 'science';
    if (scores.commerce === maxScore) return 'commerce';
    return 'arts';
  };

  const totalQuestions = sections.reduce((sum, section) => sum + section.questions.length, 0);
  const answeredQuestions = Object.keys(answers).length;
  const progress = (answeredQuestions / totalQuestions) * 100;

  const currentQuestionData = sections[currentSection].questions[currentQuestion];
  const currentQuestionId = currentQuestionData.id;
  const currentSectionData = sections[currentSection];
  const IconComponent = currentSectionData.icon;

  if (showResults) {
    const recommendedStream = calculateResult();
    const recommendation = streamRecommendations[recommendedStream as keyof typeof streamRecommendations];
    const RecommendationIcon = recommendation.icon;

    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background py-8 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Back to Home */}
          <Link to="/" className="inline-flex items-center text-muted-foreground hover:text-primary mb-6 transition-colors">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>

          <Card className="border-border shadow-large">
            <CardHeader className="text-center pb-6">
              <div className="w-16 h-16 bg-gradient-success rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-secondary-foreground" />
              </div>
              <CardTitle className="text-3xl text-foreground">Assessment Complete!</CardTitle>
              <p className="text-muted-foreground">
                Based on your comprehensive assessment, here's your personalized recommendation
              </p>
            </CardHeader>
            
            <CardContent className="space-y-8">
              {/* Main Recommendation */}
              <div className={`${recommendation.bgColor} rounded-2xl p-8`}>
                <div className="text-center mb-6">
                  <div className={`w-16 h-16 ${recommendation.bgColor} rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <RecommendationIcon className={`h-8 w-8 ${recommendation.color}`} />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">{recommendation.name}</h3>
                  <p className="text-muted-foreground text-lg">{recommendation.description}</p>
                </div>

                {/* Skills Match */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-foreground mb-3">Your Key Strengths:</h4>
                  <div className="flex flex-wrap gap-2">
                    {recommendation.skills.map((skill, index) => (
                      <Badge key={index} variant="secondary" className="text-sm px-3 py-1">
                        <Star className="h-3 w-3 mr-1" />
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Top Career Options */}
                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-4">Top Career Opportunities:</h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    {recommendation.topCareers.map((career, index) => (
                      <div key={index} className="bg-background/50 rounded-lg p-4 border border-border">
                        <h5 className="font-semibold text-foreground mb-2">{career.name}</h5>
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Growth:</span>
                            <span className="text-secondary font-medium">{career.growth}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Salary:</span>
                            <span className="text-foreground font-medium">{career.salary}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid md:grid-cols-2 gap-4">
                <Button variant="hero" size="lg" className="h-14">
                  <BookOpen className="h-5 w-5 mr-2" />
                  Explore {recommendation.name} Courses
                </Button>
                <Button variant="success" size="lg" className="h-14">
                  <Users className="h-5 w-5 mr-2" />
                  Find Colleges Near You
                </Button>
              </div>

              {/* Additional Actions */}
              <div className="grid md:grid-cols-3 gap-4 pt-4 border-t border-border">
                <Button variant="outline" className="h-12">
                  Download Report
                </Button>
                <Button variant="outline" className="h-12">
                  Schedule Counseling
                </Button>
                <Button 
                  variant="ghost" 
                  className="h-12"
                  onClick={() => {
                    setCurrentSection(0);
                    setCurrentQuestion(0);
                    setAnswers({});
                    setShowResults(false);
                  }}
                >
                  Retake Assessment
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Back to Home */}
        <Link to="/" className="inline-flex items-center text-muted-foreground hover:text-primary mb-6 transition-colors">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Home
        </Link>

        {/* Progress Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <IconComponent className={`h-4 w-4 mr-2 ${currentSectionData.color}`} />
            {currentSectionData.title}
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Comprehensive Career Assessment
          </h1>
          <p className="text-muted-foreground">{currentSectionData.description}</p>
        </div>

        {/* Main Assessment Card */}
        <Card className="border-border shadow-large">
          <CardHeader>
            <div className="flex justify-between items-center mb-4">
              <CardTitle className="text-lg text-foreground">
                Section {currentSection + 1} of {sections.length} • Question {currentQuestion + 1} of {sections[currentSection].questions.length}
              </CardTitle>
              <span className="text-sm text-muted-foreground">{Math.round(progress)}% Complete</span>
            </div>
            <Progress value={progress} className="w-full mb-4" />
            
            {/* Section Progress */}
            <div className="flex space-x-2">
              {sections.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 flex-1 rounded-full ${
                    index < currentSection 
                      ? 'bg-secondary' 
                      : index === currentSection 
                      ? 'bg-primary' 
                      : 'bg-muted'
                  }`}
                />
              ))}
            </div>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <h3 className="text-xl font-medium text-foreground leading-relaxed">
              {currentQuestionData.question}
            </h3>

            <div className="space-y-3">
              {currentQuestionData.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(currentQuestionId, index)}
                  className={`w-full p-5 text-left rounded-lg border transition-all duration-200 ${
                    answers[currentQuestionId] === index
                      ? 'border-primary bg-primary/5 text-primary shadow-soft'
                      : 'border-border bg-card hover:border-primary/50 hover:bg-muted/50 text-foreground hover:shadow-soft'
                  }`}
                >
                  <div className="flex items-start">
                    <div className={`w-6 h-6 rounded-full border-2 mr-4 mt-0.5 flex items-center justify-center ${
                      answers[currentQuestionId] === index
                        ? 'border-primary bg-primary'
                        : 'border-muted-foreground'
                    }`}>
                      {answers[currentQuestionId] === index && (
                        <div className="w-2.5 h-2.5 bg-primary-foreground rounded-full"></div>
                      )}
                    </div>
                    <span className="leading-relaxed">{option}</span>
                  </div>
                </button>
              ))}
            </div>

            <div className="flex justify-between pt-6">
              <Button
                variant="outline"
                onClick={prevQuestion}
                disabled={currentSection === 0 && currentQuestion === 0}
                className="flex items-center"
              >
                <ChevronLeft className="h-4 w-4 mr-2" />
                Previous
              </Button>
              
              <Button
                onClick={nextQuestion}
                disabled={answers[currentQuestionId] === undefined}
                variant={currentSection === sections.length - 1 && currentQuestion === sections[currentSection].questions.length - 1 ? "hero" : "default"}
                className="flex items-center"
              >
                {currentSection === sections.length - 1 && currentQuestion === sections[currentSection].questions.length - 1 ? (
                  <>
                    <Lightbulb className="h-4 w-4 mr-2" />
                    Get My Results
                  </>
                ) : (
                  <>
                    Next
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Trust Indicators */}
        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground mb-2">Scientifically designed assessment trusted by 50,000+ students</p>
          <div className="flex justify-center space-x-6 opacity-60">
            <span className="text-sm font-semibold">CBSE Aligned</span>
            <span className="text-sm font-semibold">NCERT Guidelines</span>
            <span className="text-sm font-semibold">Career Counselor Approved</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Assessment;