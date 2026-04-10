import { motion } from 'motion/react';
import { 
  FileText, 
  Target, 
  Briefcase, 
  TrendingUp, 
  Plus, 
  ArrowUpRight,
  Clock,
  CheckCircle2
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { useAuth } from '@/components/FirebaseProvider';
import { useEffect, useState } from 'react';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase';
import { collection, query, onSnapshot, getCountFromServer } from 'firebase/firestore';

export default function DashboardHome() {
  const { user, profile } = useAuth();
  const [cvCount, setCvCount] = useState(0);

  useEffect(() => {
    if (!user) return;

    const path = `users/${user.uid}/cvs`;
    const q = query(collection(db, path));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setCvCount(snapshot.size);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, path);
    });

    return () => unsubscribe();
  }, [user]);

  const stats = [
    { label: 'CVs Created', value: cvCount.toString(), icon: FileText, color: 'text-blue-500' },
    { label: 'Job Matches', value: '12', icon: Briefcase, color: 'text-green-500' },
    { label: 'Profile Strength', value: `${profile?.profileStrength || 65}%`, icon: TrendingUp, color: 'text-purple-500' },
  ];

  const recentActivity = [
    { type: 'CV', title: 'Software Engineer Resume', time: '2 hours ago', status: 'Completed' },
    { type: 'Job', title: 'Senior Frontend Developer at Meta', time: '5 hours ago', status: 'Matched' },
    { type: 'Skill', title: 'React Performance Optimization', time: '1 day ago', status: 'Recommended' },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, {user?.displayName?.split(' ')[0] || 'User'}! 👋</h1>
          <p className="text-muted-foreground">Here's what's happening with your career journey today.</p>
        </div>
        <Button asChild className="gap-2">
          <Link to="/dashboard/cv-builder">
            <Plus className="w-4 h-4" /> Create New CV
          </Link>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card>
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
                </div>
                <div className={`p-3 rounded-xl bg-muted ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Strength & Quick Actions */}
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Profile Strength</CardTitle>
              <CardDescription>Complete your profile to get better AI recommendations.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>85% Complete</span>
                  <span className="text-primary font-medium">Almost there!</span>
                </div>
                <Progress value={85} className="h-2" />
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-border bg-muted/30 flex items-center gap-4">
                  <div className="bg-green-500/10 p-2 rounded-lg">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Experience Added</p>
                    <p className="text-xs text-muted-foreground">3 positions listed</p>
                  </div>
                </div>
                <div className="p-4 rounded-xl border border-border bg-muted/30 flex items-center gap-4">
                  <div className="bg-yellow-500/10 p-2 rounded-lg">
                    <Plus className="w-5 h-5 text-yellow-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">Missing Skills</p>
                    <p className="text-xs text-muted-foreground">Add 2 more skills</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recommended Jobs Preview */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Recommended Jobs</CardTitle>
                <CardDescription>Based on your latest CV and skills.</CardDescription>
              </div>
              <Button variant="ghost" size="sm" asChild>
                <Link to="/dashboard/jobs" className="gap-1">
                  View All <ArrowUpRight className="w-4 h-4" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { title: 'Senior Frontend Engineer', company: 'TechFlow', salary: '$140k - $180k', match: '98%' },
                { title: 'Product Designer', company: 'CreativeLabs', salary: '$120k - $150k', match: '92%' },
              ].map((job) => (
                <div key={job.title} className="flex items-center justify-between p-4 rounded-xl border border-border hover:bg-muted/30 transition-colors cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Briefcase className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold">{job.title}</h4>
                      <p className="text-sm text-muted-foreground">{job.company} • {job.salary}</p>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-green-500/10 text-green-600 border-green-200">
                    {job.match} Match
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <div className="space-y-8">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {recentActivity.map((activity, i) => (
                <div key={i} className="flex gap-4">
                  <div className="mt-1">
                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium leading-none">{activity.title}</p>
                    <p className="text-xs text-muted-foreground">{activity.time}</p>
                    <Badge variant="outline" className="text-[10px] h-5 px-1.5">
                      {activity.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
