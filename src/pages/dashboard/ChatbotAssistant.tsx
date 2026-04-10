import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  MessageSquare, 
  Send, 
  User, 
  Bot, 
  Sparkles, 
  Paperclip, 
  MoreVertical,
  RefreshCw,
  FileText,
  Briefcase,
  Target
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { chatWithAssistant } from '@/lib/gemini';
import { useAuth } from '@/components/FirebaseProvider';
import { toast } from 'sonner';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export default function ChatbotAssistant() {
  const { user, profile } = useAuth();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: `Hello ${user?.displayName?.split(' ')[0] || ''}! I'm your CareerAI assistant. How can I help you today? I can assist with CV writing, career advice, or job search tips.`,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setIsLoading(true);

    try {
      const response = await chatWithAssistant(currentInput, { user, profile });
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response || "I'm sorry, I couldn't process that request.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      toast.error('Failed to get AI response');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col p-8 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">AI Career Assistant</h1>
          <p className="text-muted-foreground">Your personal coach for everything career-related.</p>
        </div>
        <Button variant="outline" size="sm" className="gap-2">
          <RefreshCw className="w-4 h-4" /> Clear Chat
        </Button>
      </div>

      <div className="flex-grow flex gap-6 overflow-hidden">
        {/* Chat Area */}
        <Card className="flex-grow flex flex-col overflow-hidden border-border shadow-lg">
          <CardHeader className="border-b border-border bg-muted/30 py-4">
            <div className="flex items-center gap-3">
              <div className="bg-primary p-2 rounded-lg">
                <Bot className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <CardTitle className="text-base">CareerAI Assistant</CardTitle>
                <CardDescription className="text-xs flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  Online & Ready to help
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="flex-grow overflow-y-auto p-6 space-y-6">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <Avatar className={`w-8 h-8 border ${msg.role === 'assistant' ? 'bg-primary border-primary' : 'bg-muted border-border'}`}>
                  {msg.role === 'assistant' ? (
                    <Bot className="w-4 h-4 text-primary-foreground" />
                  ) : (
                    <User className="w-4 h-4" />
                  )}
                </Avatar>
                <div className={`max-w-[80%] space-y-1 ${msg.role === 'user' ? 'items-end' : ''}`}>
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-primary text-primary-foreground rounded-tr-none' 
                      : 'bg-muted text-foreground rounded-tl-none'
                  }`}>
                    {msg.content}
                  </div>
                  <span className="text-[10px] text-muted-foreground px-2">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex gap-4">
                <Avatar className="w-8 h-8 border bg-primary border-primary">
                  <Bot className="w-4 h-4 text-primary-foreground" />
                </Avatar>
                <div className="bg-muted p-4 rounded-2xl rounded-tl-none flex gap-1 items-center">
                  <span className="w-1.5 h-1.5 bg-muted-foreground/40 rounded-full animate-bounce" />
                  <span className="w-1.5 h-1.5 bg-muted-foreground/40 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 bg-muted-foreground/40 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}
            <div ref={scrollRef} />
          </CardContent>

          <div className="p-4 border-t border-border bg-card">
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="shrink-0 text-muted-foreground">
                <Paperclip className="w-5 h-5" />
              </Button>
              <Input 
                placeholder="Type your message..." 
                className="flex-grow bg-muted/30 border-none focus-visible:ring-1"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              />
              <Button onClick={handleSend} disabled={isLoading || !input.trim()} className="shrink-0">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>

        {/* Quick Actions Sidebar */}
        <div className="w-64 hidden lg:flex flex-col gap-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button variant="outline" className="w-full justify-start gap-2 text-xs h-9">
                <FileText className="w-3.5 h-3.5" /> Review my CV
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2 text-xs h-9">
                <Briefcase className="w-3.5 h-3.5" /> Salary negotiation
              </Button>
              <Button variant="outline" className="w-full justify-start gap-2 text-xs h-9">
                <Target className="w-3.5 h-3.5" /> Interview prep
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-4 space-y-3">
              <div className="flex items-center gap-2 text-primary">
                <Sparkles className="w-4 h-4" />
                <span className="text-xs font-bold uppercase tracking-wider">Pro Tip</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Try asking "How can I improve my summary for a Staff Engineer role?" to get targeted advice.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
