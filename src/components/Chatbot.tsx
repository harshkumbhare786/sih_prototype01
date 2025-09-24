import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User, Mic, MicOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { t, language } = useLanguage();
  const { user } = useAuth();

  // Initial welcome message
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeMessage: Message = {
        id: '1',
        text: `Hello ${user?.name || 'there'}! I'm your Ocean Safety Assistant. I can help you with:\n\n• Report hazards step-by-step\n• Ocean safety tips\n• Platform guidance\n• Emergency procedures\n\nHow can I assist you today?`,
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages([welcomeMessage]);
    }
  }, [isOpen, user?.name]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Mock responses based on user input
  const generateBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('report') || lowerMessage.includes('hazard')) {
      return "I can help you report a hazard! Follow these steps:\n\n1. Go to the 'Report Hazard' page\n2. Select the hazard type\n3. Add location details\n4. Upload photos/videos if available\n5. Submit for AI verification\n\nWould you like me to guide you through the reporting process?";
    }
    
    if (lowerMessage.includes('oil spill')) {
      return "⚠️ Oil Spill Emergency Protocol:\n\n1. Note exact location & time\n2. Take photos/videos safely\n3. Report immediately via our platform\n4. Avoid contact with oil\n5. Alert local authorities\n\nThis is classified as HIGH PRIORITY. Please report this immediately!";
    }
    
    if (lowerMessage.includes('safety') || lowerMessage.includes('tips')) {
      return "🌊 Ocean Safety Tips:\n\n• Always check weather conditions\n• Report any unusual observations\n• Avoid contaminated water\n• Follow local authority guidelines\n• Use proper safety equipment\n\nNeed specific safety information for your area?";
    }
    
    if (lowerMessage.includes('trust score') || lowerMessage.includes('score')) {
      return `Your current trust score is ${user?.trustScore || 85}%! 📊\n\nTo improve it:\n• Submit accurate reports\n• Add detailed descriptions\n• Include photos/videos\n• Report regularly\n• Engage with community\n\nHigher trust scores get faster verification!`;
    }
    
    if (lowerMessage.includes('emergency') || lowerMessage.includes('urgent')) {
      return "🚨 EMERGENCY PROTOCOL:\n\n1. Ensure your immediate safety\n2. Call local emergency services\n3. Report through our Emergency Alert\n4. Provide exact coordinates\n5. Stay away from danger zone\n\nFor immediate emergencies, call your local emergency number first!";
    }
    
    if (lowerMessage.includes('badge') || lowerMessage.includes('points')) {
      return `You have ${user?.points || 1250} points and ${user?.badges?.length || 2} badges! 🏆\n\nEarn more by:\n• Reporting verified hazards (+100 pts)\n• Quick response (+50 pts)\n• Community engagement (+25 pts)\n• Accurate locations (+75 pts)\n\nNext badge: Ocean Guardian (3000 points)`;
    }
    
    if (lowerMessage.includes('help') || lowerMessage.includes('how')) {
      return "I'm here to help! I can assist with:\n\n🔸 Hazard reporting guidance\n🔸 Platform navigation\n🔸 Safety protocols\n🔸 Emergency procedures\n🔸 Trust score info\n🔸 Community features\n\nJust ask me anything about ocean safety or the platform!";
    }
    
    // Default multilingual responses
    const defaultResponses = {
      en: "I understand you're asking about ocean safety. Could you be more specific? I can help with hazard reporting, safety tips, emergency procedures, or platform guidance.",
      hi: "मैं समझता हूं कि आप समुद्री सुरक्षा के बारे में पूछ रहे हैं। क्या आप अधिक विशिष्ट हो सकते हैं?",
      mr: "मी समजतो की तुम्ही समुद्री सुरक्षेबद्दल विचारत आहात। तुम्ही अधिक विशिष्ट असू शकता का?",
      te: "మీరు సముద్ర భద్రత గురించి అడుగుతున్నారని నేను అర్థం చేసుకున్నాను। మీరు మరింత నిర్దిష్టంగా చెప్పగలరా?",
      ur: "میں سمجھتا ہوں کہ آپ سمندری حفاظت کے بارے میں پوچھ رہے ہیں۔ کیا آپ زیادہ مخصوص ہو سکتے ہیں؟"
    };
    
    return defaultResponses[language] || defaultResponses.en;
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue.trim(),
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: generateBotResponse(inputValue),
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const toggleVoiceInput = () => {
    if (!isListening) {
      // Start voice recognition (mock)
      setIsListening(true);
      setInputValue("Listening...");
      
      // Simulate voice input
      setTimeout(() => {
        setInputValue("How do I report an oil spill?");
        setIsListening(false);
      }, 2000);
    } else {
      setIsListening(false);
      setInputValue('');
    }
  };

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full ocean-gradient shadow-lg hover-glow z-50"
        size="lg"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>
    );
  }

  return (
    <Card className="fixed bottom-6 right-6 w-96 h-[500px] glass-card border-ocean shadow-xl z-50 flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-full bg-ocean-primary/20">
            <Bot className="h-5 w-5 text-ocean-primary" />
          </div>
          <div>
            <CardTitle className="text-lg">{t('chatbot.title')}</CardTitle>
            <Badge variant="outline" className="text-xs text-ocean-primary border-ocean-primary">
              {language.toUpperCase()} • Online
            </Badge>
          </div>
        </div>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => setIsOpen(false)}
          className="h-8 w-8 p-0"
        >
          <X className="h-4 w-4" />
        </Button>
      </CardHeader>
      
      <CardContent className="flex flex-col flex-1 p-0">
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex items-start space-x-2 ${
                message.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {message.sender === 'bot' && (
                <div className="p-1 rounded-full bg-ocean-primary/20">
                  <Bot className="h-4 w-4 text-ocean-primary" />
                </div>
              )}
              <div
                className={`max-w-[75%] p-3 rounded-lg text-sm whitespace-pre-line ${
                  message.sender === 'user'
                    ? 'bg-ocean-primary text-white'
                    : 'bg-muted text-foreground'
                }`}
              >
                {message.text}
              </div>
              {message.sender === 'user' && (
                <div className="p-1 rounded-full bg-ocean-secondary/20">
                  <User className="h-4 w-4 text-ocean-secondary" />
                </div>
              )}
            </div>
          ))}
          
          {isTyping && (
            <div className="flex items-start space-x-2">
              <div className="p-1 rounded-full bg-ocean-primary/20">
                <Bot className="h-4 w-4 text-ocean-primary" />
              </div>
              <div className="bg-muted p-3 rounded-lg text-sm">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-ocean-primary rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-ocean-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-ocean-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-ocean-muted">
          <div className="flex space-x-2">
            <div className="flex-1 relative">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={t('chatbot.placeholder')}
                className="ocean-focus pr-10"
                disabled={isListening}
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-1 top-1 h-8 w-8 p-0"
                onClick={toggleVoiceInput}
              >
                {isListening ? (
                  <MicOff className="h-4 w-4 text-coral-primary" />
                ) : (
                  <Mic className="h-4 w-4" />
                )}
              </Button>
            </div>
            <Button 
              onClick={handleSendMessage}
              disabled={!inputValue.trim() || isListening}
              className="ocean-gradient"
              size="sm"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default Chatbot;