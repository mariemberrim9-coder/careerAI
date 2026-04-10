import { motion } from 'motion/react';
import { 
  Compass, 
  TrendingUp, 
  DollarSign, 
  Map, 
  ArrowRight,
  Sparkles,
  Info
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const data = [
  { year: '2021', salary: 95000 },
  { year: '2022', salary: 110000 },
  { year: '2023', salary: 125000 },
  { year: '2024', salary: 145000 },
  { year: '2025', salary: 160000 },
  { year: '2026', salary: 180000 },
];

export default function CareerGuidance() {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Career Guidance</h1>
          <p className="text-muted-foreground">AI-driven insights to help you navigate your professional path.</p>
        </div>
        <Button className="gap-2">
          <Sparkles className="w-4 h-4" /> Refresh Analysis
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Salary Trends */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-green-500" />
              Salary Projection
            </CardTitle>
            <CardDescription>Estimated salary growth for your role and experience level.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorSalary" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis 
                    stroke="hsl(var(--muted-foreground))" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false}
                    tickFormatter={(value) => `$${value/1000}k`}
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                    itemStyle={{ color: 'hsl(var(--primary))' }}
                  />
                  <Area type="monotone" dataKey="salary" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorSalary)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Industry Trends */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-500" />
              Market Trends
            </CardTitle>
            <CardDescription>What's hot in your industry right now.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { label: 'AI Integration', growth: '+45%', desc: 'High demand for engineers who can integrate LLMs.' },
              { label: 'Remote Work', growth: '-12%', desc: 'Shift towards hybrid models in major tech hubs.' },
              { label: 'Rust/Go', growth: '+30%', desc: 'Increasing adoption for high-performance systems.' },
            ].map((trend) => (
              <div key={trend.label} className="p-3 rounded-lg border border-border bg-muted/30">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-semibold text-sm">{trend.label}</span>
                  <Badge variant={trend.growth.startsWith('+') ? 'default' : 'destructive'} className="text-[10px]">
                    {trend.growth}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">{trend.desc}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Career Roadmap */}
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Map className="w-5 h-5 text-purple-500" />
              Your Personalized Roadmap
            </CardTitle>
            <CardDescription>A step-by-step guide to reaching your next career milestone.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
              {[
                { title: 'Master Advanced System Design', desc: 'Focus on distributed systems and microservices architecture.', status: 'In Progress' },
                { title: 'Lead a Major Project', desc: 'Take ownership of a high-impact feature from conception to deployment.', status: 'Next Step' },
                { title: 'Transition to Staff Engineer', desc: 'Develop leadership skills and influence technical direction across teams.', status: 'Long Term' },
              ].map((step, i) => (
                <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-border bg-card group-[.is-active]:bg-primary group-[.is-active]:text-primary-foreground shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
                    <span className="text-sm font-bold">{i + 1}</span>
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-border bg-card shadow-sm">
                    <div className="flex items-center justify-between space-x-2 mb-1">
                      <div className="font-bold text-foreground">{step.title}</div>
                      <Badge variant="outline" className="text-[10px]">{step.status}</Badge>
                    </div>
                    <div className="text-muted-foreground text-sm">{step.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
