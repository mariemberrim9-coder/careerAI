import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { 
  CheckCircle2, 
  Sparkles, 
  FileText, 
  Target, 
  Briefcase, 
  ArrowRight,
  ChevronRight
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow pt-16">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full opacity-10 blur-3xl bg-gradient-to-br from-primary via-secondary to-accent" />
          </div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-6">
                <Sparkles className="w-3 h-3" />
                <span>AI-Powered Career Growth</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-foreground to-foreground/70">
                Land Your Dream Job <br className="hidden md:block" /> with AI Precision
              </h1>
              <p className="max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed">
                Build ATS-optimized CVs, get personalized career guidance, and discover jobs that match your skills—all powered by advanced AI.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" className="h-12 px-8 text-base" asChild>
                  <Link to="/auth?mode=signup">
                    Build Your CV Now <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="h-12 px-8 text-base" asChild>
                  <Link to="/features">Explore Features</Link>
                </Button>
              </div>
            </motion.div>

            {/* Dashboard Preview */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-16 relative mx-auto max-w-5xl"
            >
              <div className="rounded-2xl border border-border bg-card shadow-2xl overflow-hidden aspect-video">
                <img 
                  src="https://picsum.photos/seed/dashboard/1200/800" 
                  alt="CareerAI Dashboard Preview" 
                  className="w-full h-full object-cover opacity-80"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Social Proof */}
        <section className="py-12 border-y border-border bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-center text-sm font-medium text-muted-foreground mb-8 uppercase tracking-widest">
              Trusted by professionals from
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50 grayscale">
              {['Google', 'Meta', 'Amazon', 'Apple', 'Microsoft'].map((company) => (
                <span key={company} className="text-2xl font-bold">{company}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything You Need to Succeed</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Our comprehensive suite of AI tools handles the heavy lifting of your job search.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: 'AI CV Builder',
                  description: 'Generate ATS-optimized resumes in minutes with smart content suggestions.',
                  icon: FileText,
                  color: 'bg-blue-500/10 text-blue-500'
                },
                {
                  title: 'Career Guidance',
                  description: 'Get personalized advice on career paths, salary trends, and industry insights.',
                  icon: Target,
                  color: 'bg-purple-500/10 text-purple-500'
                },
                {
                  title: 'Smart Job Matching',
                  description: 'Discover job opportunities that perfectly align with your skills and experience.',
                  icon: Briefcase,
                  color: 'bg-green-500/10 text-green-500'
                }
              ].map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 rounded-2xl border border-border bg-card hover:shadow-lg transition-shadow"
                >
                  <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-6`}>
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {feature.description}
                  </p>
                  <Link to="/features" className="inline-flex items-center text-sm font-semibold text-primary hover:underline">
                    Learn more <ChevronRight className="ml-1 w-4 h-4" />
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-24 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
              <p className="text-muted-foreground">Three simple steps to your next career milestone.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                { step: '01', title: 'Create Profile', desc: 'Input your experience, education, and skills into our intuitive interface.' },
                { step: '02', title: 'AI Generation', desc: 'Our AI analyzes your data to create a professional CV and career roadmap.' },
                { step: '03', title: 'Apply & Succeed', desc: 'Download your CV and start applying to jobs matched specifically for you.' }
              ].map((item, i) => (
                <div key={item.step} className="relative">
                  <div className="text-6xl font-black text-primary/10 absolute -top-8 -left-4 -z-10">{item.step}</div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-primary rounded-3xl p-12 text-center text-primary-foreground relative overflow-hidden">
              <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Accelerate Your Career?</h2>
                <p className="text-primary-foreground/80 mb-10 max-w-xl mx-auto text-lg">
                  Join thousands of professionals who have already transformed their job search with CareerAI.
                </p>
                <Button size="lg" variant="secondary" className="h-12 px-8 text-base font-bold" asChild>
                  <Link to="/auth?mode=signup">Get Started For Free</Link>
                </Button>
                <p className="mt-6 text-sm text-primary-foreground/60 flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-4 h-4" /> No credit card required
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
