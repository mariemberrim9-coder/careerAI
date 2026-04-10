import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Briefcase, 
  MapPin, 
  DollarSign, 
  Clock, 
  Search, 
  Filter, 
  ChevronRight,
  Star,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const jobs = [
  {
    id: 1,
    title: 'Senior Frontend Developer',
    company: 'Meta',
    location: 'Menlo Park, CA (Hybrid)',
    salary: '$180k - $240k',
    match: 98,
    posted: '2 days ago',
    type: 'Full-time',
    skills: ['React', 'TypeScript', 'GraphQL', 'System Design'],
    description: 'We are looking for a Senior Frontend Developer to join our core product team and help build the next generation of social experiences.'
  },
  {
    id: 2,
    title: 'Staff Software Engineer',
    company: 'Stripe',
    location: 'Remote',
    salary: '$200k - $260k',
    match: 95,
    posted: '5 hours ago',
    type: 'Full-time',
    skills: ['Node.js', 'Go', 'Distributed Systems', 'Security'],
    description: 'Join Stripe to help build the infrastructure of the internet economy. You will work on high-availability systems that process billions of dollars.'
  },
  {
    id: 3,
    title: 'Frontend Engineer (L5)',
    company: 'Netflix',
    location: 'Los Gatos, CA',
    salary: '$220k - $300k',
    match: 92,
    posted: '1 day ago',
    type: 'Full-time',
    skills: ['React', 'Node.js', 'Performance', 'A/B Testing'],
    description: 'Netflix is looking for a talented Frontend Engineer to help us deliver the best streaming experience to millions of users worldwide.'
  }
];

export default function JobRecommendations() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Job Recommendations</h1>
          <p className="text-muted-foreground">Smart job matches based on your AI-optimized profile.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search jobs..." 
              className="pl-10 w-[240px]" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-md mb-8">
          <TabsTrigger value="all">All Matches</TabsTrigger>
          <TabsTrigger value="high">High Match (90%+)</TabsTrigger>
          <TabsTrigger value="saved">Saved Jobs</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-6">
          {jobs.map((job, i) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="hover:shadow-md transition-shadow cursor-pointer group">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Company Logo Placeholder */}
                    <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center shrink-0">
                      <Briefcase className="w-8 h-8 text-primary" />
                    </div>

                    <div className="flex-grow space-y-4">
                      <div className="flex flex-col md:flex-row justify-between items-start gap-2">
                        <div>
                          <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{job.title}</h3>
                          <p className="text-muted-foreground font-medium">{job.company}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-right hidden md:block">
                            <div className="text-sm font-bold text-green-600">{job.match}% Match</div>
                            <div className="text-[10px] text-muted-foreground uppercase tracking-wider">AI Score</div>
                          </div>
                          <Button variant="ghost" size="icon" className="rounded-full">
                            <Star className="w-5 h-5" />
                          </Button>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-4 h-4" /> {job.location}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <DollarSign className="w-4 h-4" /> {job.salary}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4" /> {job.posted}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {job.skills.map(skill => (
                          <Badge key={skill} variant="secondary" className="bg-muted text-muted-foreground font-normal">
                            {skill}
                          </Badge>
                        ))}
                      </div>

                      <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                        {job.description}
                      </p>
                    </div>

                    <div className="flex flex-col justify-center md:border-l border-border md:pl-6 gap-3">
                      <Button className="w-full md:w-32">Apply Now</Button>
                      <Button variant="outline" className="w-full md:w-32">Details</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
