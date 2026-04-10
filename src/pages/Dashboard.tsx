import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FileText, 
  Compass, 
  Briefcase, 
  BarChart3, 
  MessageSquare, 
  Settings,
  LogOut,
  User,
  Menu,
  X
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useState, useEffect } from 'react';
import { useAuth } from '@/components/FirebaseProvider';
import { auth } from '@/lib/firebase';
import { signOut } from 'firebase/auth';
import { toast } from 'sonner';

// Real sub-pages
import DashboardHome from './dashboard/DashboardHome';
import CVBuilder from './dashboard/CVBuilder';
import CareerGuidance from './dashboard/CareerGuidance';
import JobRecommendations from './dashboard/JobRecommendations';
import SkillGapAnalyzer from './dashboard/SkillGapAnalyzer';
import ChatbotAssistant from './dashboard/ChatbotAssistant';
import ProfileSettings from './dashboard/ProfileSettings';

export default function Dashboard() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, loading, profile } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      navigate('/auth');
    }
  }, [user, loading, navigate]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.success('Logged out successfully');
      navigate('/');
    } catch (error) {
      toast.error('Failed to log out');
    }
  };

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) return null;

  const menuItems = [
    { icon: LayoutDashboard, label: 'Overview', path: '/dashboard' },
    { icon: FileText, label: 'CV Builder', path: '/dashboard/cv-builder' },
    { icon: Compass, label: 'Career Guidance', path: '/dashboard/guidance' },
    { icon: Briefcase, label: 'Job Matches', path: '/dashboard/jobs' },
    { icon: BarChart3, label: 'Skill Analysis', path: '/dashboard/skills' },
    { icon: MessageSquare, label: 'AI Assistant', path: '/dashboard/chat' },
  ];

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 border-r border-border bg-card flex flex-col hidden md:flex">
        <div className="p-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <Briefcase className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold tracking-tight">CareerAI</span>
          </Link>
        </div>
        
        <nav className="flex-grow px-4 space-y-1">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                location.pathname === item.path 
                  ? "bg-primary text-primary-foreground" 
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="p-4 mt-auto">
          <Separator className="mb-4" />
          <Link
            to="/dashboard/settings"
            className={cn(
              "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors mb-2",
              location.pathname === '/dashboard/settings' 
                ? "bg-primary text-primary-foreground" 
                : "text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            <Settings className="w-4 h-4" />
            Settings
          </Link>
          <Button 
            variant="ghost" 
            className="w-full justify-start gap-3 text-muted-foreground hover:text-destructive"
            onClick={handleLogout}
          >
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-border bg-card flex items-center justify-between px-8">
          <h2 className="text-lg font-semibold">
            {menuItems.find(item => item.path === location.pathname)?.label || 'Dashboard'}
          </h2>
          
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium">{user.displayName || 'User'}</p>
              <p className="text-xs text-muted-foreground">{user.email}</p>
            </div>
            <Avatar className="w-8 h-8 border border-border">
              <AvatarImage src={user.photoURL || undefined} />
              <AvatarFallback>{user.displayName?.charAt(0) || 'U'}</AvatarFallback>
            </Avatar>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-grow overflow-y-auto bg-muted/10">
          <Routes>
            <Route index element={<DashboardHome />} />
            <Route path="cv-builder" element={<CVBuilder />} />
            <Route path="guidance" element={<CareerGuidance />} />
            <Route path="jobs" element={<JobRecommendations />} />
            <Route path="skills" element={<SkillGapAnalyzer />} />
            <Route path="chat" element={<ChatbotAssistant />} />
            <Route path="settings" element={<ProfileSettings />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
