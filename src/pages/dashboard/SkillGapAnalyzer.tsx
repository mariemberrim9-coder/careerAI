import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  BarChart3, 
  Search, 
  CheckCircle2, 
  AlertCircle, 
  BookOpen, 
  ExternalLink,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer 
} from 'recharts';

const skillData = [
  { subject: 'Frontend', A: 120, B: 110, fullMark: 150 },
  { subject: 'Backend', A: 98, B: 130, fullMark: 150 },
  { subject: 'System Design', A: 86, B: 130, fullMark: 150 },
  { subject: 'Cloud', A: 99, B: 100, fullMark: 150 },
  { subject: 'Testing', A: 85, B: 90, fullMark: 150 },
  { subject: 'Soft Skills', A: 65, B: 85, fullMark: 150 },
];

export default function SkillGapAnalyzer() {
  const [targetJob, setTargetJob] = useState('');

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Skill Gap Analyzer</h1>
          <p className="text-muted-foreground">Compare your skills against your target job requirements.</p>
        </div>
      </div>

      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-grow space-y-2">
              <label className="text-sm font-medium">Enter Target Job Title or Description</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  placeholder="e.g. Senior Software Engineer at Google" 
                  className="pl-10 bg-background"
                  value={targetJob}
                  onChange={(e) => setTargetJob(e.target.value)}
                />
              </div>
            </div>
            <Button className="gap-2 h-10">
              <Sparkles className="w-4 h-4" /> Analyze Gap
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Skill Comparison Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Skill Comparison</CardTitle>
            <CardDescription>Your skills (Blue) vs. Target requirements (Gray)</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[400px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={skillData}>
                  <PolarGrid stroke="hsl(var(--border))" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                  <Radar
                    name="Your Skills"
                    dataKey="A"
                    stroke="hsl(var(--primary))"
                    fill="hsl(var(--primary))"
                    fillOpacity={0.6}
                  />
                  <Radar
                    name="Target Requirements"
                    dataKey="B"
                    stroke="hsl(var(--muted-foreground))"
                    fill="hsl(var(--muted-foreground))"
                    fillOpacity={0.2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Gap Analysis Details */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-yellow-500" />
                Missing Critical Skills
              </CardTitle>
              <CardDescription>Skills you need to acquire for this role.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { name: 'Distributed Systems', importance: 'High', gap: 60 },
                { name: 'Kubernetes', importance: 'Medium', gap: 40 },
                { name: 'System Design Patterns', importance: 'High', gap: 75 },
              ].map((skill) => (
                <div key={skill.name} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{skill.name}</span>
                    <Badge variant="outline" className="text-[10px]">{skill.importance} Importance</Badge>
                  </div>
                  <Progress value={skill.gap} className="h-1.5" />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-500" />
                Recommended Learning
              </CardTitle>
              <CardDescription>Courses to bridge your skill gaps.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { title: 'Distributed Systems Fundamentals', platform: 'Coursera', duration: '12 weeks' },
                { title: 'Advanced System Design Interview', platform: 'Educative', duration: '4 weeks' },
              ].map((course) => (
                <div key={course.title} className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/30 transition-colors cursor-pointer group">
                  <div>
                    <h4 className="text-sm font-semibold group-hover:text-primary transition-colors">{course.title}</h4>
                    <p className="text-xs text-muted-foreground">{course.platform} • {course.duration}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
