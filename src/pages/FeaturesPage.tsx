import { motion } from 'motion/react';
import { 
  Sparkles, 
  FileText, 
  Target, 
  Briefcase, 
  BarChart3, 
  MessageSquare, 
  Shield, 
  Zap, 
  Globe,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function FeaturesPage() {
  const features = [
    {
      title: 'AI-Powered CV Builder',
      description: 'Our advanced NLP models analyze your experience to generate ATS-optimized content that highlights your strengths.',
      icon: FileText,
      image: 'https://picsum.photos/seed/cv/800/600'
    },
    {
      title: 'Personalized Career Guidance',
      description: 'Get a data-driven roadmap for your career growth, including salary trends and industry-specific advice.',
      icon: Target,
      image: 'https://picsum.photos/seed/guidance/800/600'
    },
    {
      title: 'Smart Job Recommendations',
      description: 'Stop searching and start matching. Our engine finds jobs that align with your unique skill set and preferences.',
      icon: Briefcase,
      image: 'https://picsum.photos/seed/jobs/800/600'
    },
    {
      title: 'Skill Gap Analysis',
      description: 'Identify exactly what you are missing for your dream role and get curated learning recommendations.',
      icon: BarChart3,
      image: 'https://picsum.photos/seed/skills/800/600'
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow pt-24">
        {/* Header */}
        <section className="py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
              Powerful Tools for <br /> Modern Careers
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We've combined the latest in AI technology with deep career expertise to give you an unfair advantage in the job market.
            </p>
          </div>
        </section>

        {/* Detailed Features */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
            {features.map((feature, i) => (
              <div key={feature.title} className={`flex flex-col lg:flex-row items-center gap-16 ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className="lg:w-1/2 space-y-6">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h2 className="text-3xl font-bold">{feature.title}</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                  <ul className="space-y-3">
                    {['ATS-Optimized', 'Real-time Preview', 'AI Suggestions'].map(item => (
                      <li key={item} className="flex items-center gap-2 text-sm font-medium">
                        <Zap className="w-4 h-4 text-primary" /> {item}
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="gap-2">
                    <Link to="/auth?mode=signup">Try it now <ArrowRight className="w-4 h-4" /></Link>
                  </Button>
                </div>
                <div className="lg:w-1/2">
                  <div className="rounded-2xl border border-border overflow-hidden shadow-2xl">
                    <img src={feature.image} alt={feature.title} className="w-full aspect-video object-cover" referrerPolicy="no-referrer" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Trust & Security */}
        <section className="py-24 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold mb-4">Built for Trust</h2>
              <p className="text-muted-foreground">Your data is secure and your privacy is our priority.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                { title: 'Data Privacy', desc: 'We never sell your personal data. Your information is used only to improve your career insights.', icon: Shield },
                { title: 'Global Reach', desc: 'Our job matching engine covers major markets across the globe.', icon: Globe },
                { title: 'Instant Updates', desc: 'Get real-time notifications when a high-match job is posted.', icon: Zap }
              ].map(item => (
                <div key={item.title} className="text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-background border border-border flex items-center justify-center mx-auto text-primary">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
