import { useState } from "react";
import { Link } from "react-router-dom";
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
  Lightbulb
} from "lucide-react";

const QuizSection = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);

  const questions = [
    {
      id: 1,
      question: "What type of activities do you enjoy most?",
      options: [
        "Solving mathematical problems and puzzles",
        "Reading and writing stories or essays",
        "Creating art, music, or design projects",
        "Working with people and helping others"
      ]
    },
    {
      id: 2,
      question: "Which subject feels most natural to you?",
      options: [
        "Mathematics and Physics",
        "Literature and History",
        "Biology and Chemistry",
        "Economics and Business Studies"
      ]
    },
    {
      id: 3,
      question: "What kind of career environment appeals to you?",
      options: [
        "Laboratory or research facility",
        "Office with collaborative team work",
        "Creative studio or workshop",
        "Field work and outdoor activities"
      ]
    },
    {
      id: 4,
      question: "How do you prefer to solve problems?",
      options: [
        "Through logical analysis and data",
        "By discussing with others and brainstorming",
        "Using creativity and innovative thinking",
        "Following established procedures and guidelines"
      ]
    }
  ];

  const streamRecommendations = {
    science: {
      name: "Science Stream",
      icon: Calculator,
      color: "text-primary",
      bgColor: "bg-primary/10",
      description: "Perfect for analytical minds who love problem-solving",
      careers: ["Engineering", "Medicine", "Research", "Technology"]
    },
    commerce: {
      name: "Commerce Stream",
      icon: Users,
      color: "text-secondary",
      bgColor: "bg-secondary/10",
      description: "Ideal for business-minded and finance-oriented students",
      careers: ["Business", "Finance", "Economics", "Management"]
    },
    arts: {
      name: "Arts Stream",
      icon: Palette,
      color: "text-accent",
      bgColor: "bg-accent/10",
      description: "Great for creative and humanities-focused learners",
      careers: ["Literature", "Psychology", "Design", "Social Sciences"]
    }
  };

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answerIndex;
    setAnswers(newAnswers);
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateResult = () => {
    // Simple algorithm to determine stream based on answers
    const scores = { science: 0, commerce: 0, arts: 0 };
    
    answers.forEach((answer, index) => {
      if (index === 0) {
        if (answer === 0) scores.science += 2;
        if (answer === 1) scores.arts += 2;
        if (answer === 2) scores.arts += 1;
        if (answer === 3) scores.commerce += 1;
      }
      if (index === 1) {
        if (answer === 0) scores.science += 2;
        if (answer === 1) scores.arts += 2;
        if (answer === 2) scores.science += 1;
        if (answer === 3) scores.commerce += 2;
      }
      // Add more logic for other questions...
    });

    const maxScore = Math.max(scores.science, scores.commerce, scores.arts);
    if (scores.science === maxScore) return 'science';
    if (scores.commerce === maxScore) return 'commerce';
    return 'arts';
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  if (showResults) {
    const recommendedStream = calculateResult();
    const recommendation = streamRecommendations[recommendedStream as keyof typeof streamRecommendations];
    const IconComponent = recommendation.icon;

    return (
      <section id="quiz" className="py-16 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <Card className="border-border shadow-large">
              <CardHeader className="text-center pb-6">
                <div className="w-16 h-16 bg-gradient-success rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-8 w-8 text-secondary-foreground" />
                </div>
                <CardTitle className="text-2xl text-foreground">Assessment Complete!</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <p className="text-muted-foreground mb-6">
                    Based on your responses, we recommend the following academic stream:
                  </p>
                  
                  <div className={`${recommendation.bgColor} rounded-2xl p-6 mb-6`}>
                    <div className="flex items-center justify-center mb-4">
                      <div className={`w-12 h-12 ${recommendation.bgColor} rounded-lg flex items-center justify-center`}>
                        <IconComponent className={`h-6 w-6 ${recommendation.color}`} />
                      </div>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">{recommendation.name}</h3>
                    <p className="text-muted-foreground mb-4">{recommendation.description}</p>
                    
                    <div className="flex flex-wrap gap-2 justify-center">
                      {recommendation.careers.map((career, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {career}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/assessment">
                    <Button variant="hero" className="flex-1 w-full sm:w-auto">
                      <BookOpen className="h-4 w-4 mr-2" />
                      Take Full Assessment
                    </Button>
                  </Link>
                  <Button variant="outline" className="flex-1">
                    Find Colleges
                  </Button>
                </div>

                <Button 
                  variant="ghost" 
                  className="w-full text-muted-foreground"
                  onClick={() => {
                    setCurrentQuestion(0);
                    setAnswers([]);
                    setShowResults(false);
                  }}
                >
                  Retake Assessment
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="quiz" className="py-16 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            <Brain className="h-4 w-4 mr-2" />
            Aptitude Assessment
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Discover Your{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Perfect Stream
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Take our scientifically designed assessment to find the academic stream that aligns with your interests and strengths.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="border-border shadow-medium">
            <CardHeader>
              <div className="flex justify-between items-center mb-4">
                <CardTitle className="text-lg text-foreground">
                  Question {currentQuestion + 1} of {questions.length}
                </CardTitle>
                <span className="text-sm text-muted-foreground">{Math.round(progress)}% Complete</span>
              </div>
              <Progress value={progress} className="w-full" />
            </CardHeader>
            <CardContent className="space-y-6">
              <h3 className="text-xl font-medium text-foreground leading-relaxed">
                {questions[currentQuestion].question}
              </h3>

              <div className="space-y-3">
                {questions[currentQuestion].options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    className={`w-full p-4 text-left rounded-lg border transition-all duration-200 ${
                      answers[currentQuestion] === index
                        ? 'border-primary bg-primary/5 text-primary'
                        : 'border-border bg-card hover:border-primary/50 hover:bg-muted/50 text-foreground'
                    }`}
                  >
                    <div className="flex items-center">
                      <div className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${
                        answers[currentQuestion] === index
                          ? 'border-primary bg-primary'
                          : 'border-muted-foreground'
                      }`}>
                        {answers[currentQuestion] === index && (
                          <div className="w-2 h-2 bg-primary-foreground rounded-full"></div>
                        )}
                      </div>
                      {option}
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex justify-between pt-6">
                <Button
                  variant="outline"
                  onClick={prevQuestion}
                  disabled={currentQuestion === 0}
                  className="flex items-center"
                >
                  <ChevronLeft className="h-4 w-4 mr-2" />
                  Previous
                </Button>
                
                <Button
                  onClick={nextQuestion}
                  disabled={answers[currentQuestion] === undefined}
                  className="flex items-center"
                >
                  {currentQuestion === questions.length - 1 ? (
                    <>
                      <Lightbulb className="h-4 w-4 mr-2" />
                      Get Results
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
        </div>
      </div>
    </section>
  );
};

export default QuizSection;