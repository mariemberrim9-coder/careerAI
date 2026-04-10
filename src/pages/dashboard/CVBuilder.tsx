import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Plus, 
  Trash2, 
  Download, 
  Sparkles, 
  Eye, 
  ChevronLeft, 
  ChevronRight,
  FileText,
  GraduationCap,
  Briefcase,
  Wrench,
  Save,
  Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/components/FirebaseProvider';
import { db, handleFirestoreError, OperationType } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { toast } from 'sonner';
import { generateCVContent } from '@/lib/gemini';

export default function CVBuilder() {
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [isSaving, setIsSaving] = useState(false);
  const [isImproving, setIsImproving] = useState(false);

  const [formData, setFormData] = useState({
    personalInfo: {
      firstName: '',
      lastName: '',
      title: '',
      email: user?.email || '',
      phone: '',
      location: '',
      summary: ''
    },
    experience: [
      { id: '1', company: '', role: '', period: '', achievements: '' }
    ],
    education: [
      { id: '1', school: '', degree: '', period: '' }
    ],
    skills: [] as string[]
  });

  const steps = [
    { id: 1, label: 'Personal Info', icon: FileText },
    { id: 2, label: 'Experience', icon: Briefcase },
    { id: 3, label: 'Education', icon: GraduationCap },
    { id: 4, label: 'Skills', icon: Wrench },
  ];

  const handleImproveSummary = async () => {
    if (!formData.personalInfo.summary) {
      toast.error('Please enter a summary first');
      return;
    }
    setIsImproving(true);
    try {
      const result = await generateCVContent(formData);
      if (result.summary) {
        setFormData(prev => ({
          ...prev,
          personalInfo: { ...prev.personalInfo, summary: result.summary }
        }));
        toast.success('Summary improved with AI!');
      }
    } catch (error) {
      toast.error('Failed to improve summary');
    } finally {
      setIsImproving(false);
    }
  };

  const handleSave = async () => {
    if (!user) return;
    setIsSaving(true);
    const path = `users/${user.uid}/cvs`;
    try {
      await addDoc(collection(db, path), {
        title: `${formData.personalInfo.firstName} ${formData.personalInfo.lastName} CV`,
        content: formData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      toast.success('CV saved successfully!');
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, path);
    } finally {
      setIsSaving(false);
    }
  };

  const addExperience = () => {
    setFormData(prev => ({
      ...prev,
      experience: [...prev.experience, { id: Date.now().toString(), company: '', role: '', period: '', achievements: '' }]
    }));
  };

  const removeExperience = (id: string) => {
    setFormData(prev => ({
      ...prev,
      experience: prev.experience.filter(exp => exp.id !== id)
    }));
  };

  const updateExperience = (id: string, field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      experience: prev.experience.map(exp => exp.id === id ? { ...exp, [field]: value } : exp)
    }));
  };

  return (
    <div className="h-full flex flex-col">
      {/* Builder Header */}
      <div className="bg-card border-b border-border px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            {steps.map((s) => (
              <div key={s.id} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                  step === s.id ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                }`}>
                  {s.id}
                </div>
                {s.id < 4 && <div className="w-8 h-px bg-border mx-2" />}
              </div>
            ))}
          </div>
          <Separator orientation="vertical" className="h-8" />
          <h2 className="font-semibold text-lg">{steps[step - 1].label}</h2>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2" onClick={handleSave} disabled={isSaving}>
            {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Save Progress
          </Button>
          <Button className="gap-2">
            <Download className="w-4 h-4" /> Export PDF
          </Button>
        </div>
      </div>

      {/* Builder Content */}
      <div className="flex-grow flex overflow-hidden">
        {/* Form Area */}
        <div className="w-1/2 border-r border-border bg-card overflow-y-auto p-8">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-xl mx-auto space-y-8"
          >
            {step === 1 && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>First Name</Label>
                    <Input 
                      value={formData.personalInfo.firstName}
                      onChange={(e) => setFormData({ ...formData, personalInfo: { ...formData.personalInfo, firstName: e.target.value } })}
                      placeholder="John" 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Last Name</Label>
                    <Input 
                      value={formData.personalInfo.lastName}
                      onChange={(e) => setFormData({ ...formData, personalInfo: { ...formData.personalInfo, lastName: e.target.value } })}
                      placeholder="Doe" 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Professional Title</Label>
                  <Input 
                    value={formData.personalInfo.title}
                    onChange={(e) => setFormData({ ...formData, personalInfo: { ...formData.personalInfo, title: e.target.value } })}
                    placeholder="Senior Software Engineer" 
                  />
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input 
                    type="email" 
                    value={formData.personalInfo.email}
                    onChange={(e) => setFormData({ ...formData, personalInfo: { ...formData.personalInfo, email: e.target.value } })}
                    placeholder="john@example.com" 
                  />
                </div>
                <div className="space-y-2">
                  <Label>Bio / Summary</Label>
                  <div className="relative">
                    <Textarea 
                      value={formData.personalInfo.summary}
                      onChange={(e) => setFormData({ ...formData, personalInfo: { ...formData.personalInfo, summary: e.target.value } })}
                      placeholder="Briefly describe your professional background..." 
                      className="min-h-[120px] pr-12"
                    />
                    <Button 
                      size="icon" 
                      variant="ghost" 
                      className="absolute top-2 right-2 text-primary hover:bg-primary/10"
                      title="Improve with AI"
                      onClick={handleImproveSummary}
                      disabled={isImproving}
                    >
                      {isImproving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                {formData.experience.map((exp, index) => (
                  <div key={exp.id} className="p-4 rounded-xl border border-border bg-muted/30 space-y-4">
                    <div className="flex justify-between items-start">
                      <h4 className="font-semibold">Experience #{index + 1}</h4>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-destructive"
                        onClick={() => removeExperience(exp.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Company</Label>
                        <Input 
                          value={exp.company}
                          onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                          placeholder="Google" 
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Role</Label>
                        <Input 
                          value={exp.role}
                          onChange={(e) => updateExperience(exp.id, 'role', e.target.value)}
                          placeholder="Frontend Engineer" 
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Achievements</Label>
                      <Textarea 
                        value={exp.achievements}
                        onChange={(e) => updateExperience(exp.id, 'achievements', e.target.value)}
                        placeholder="List your key achievements..." 
                        className="min-h-[100px]" 
                      />
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full border-dashed gap-2" onClick={addExperience}>
                  <Plus className="w-4 h-4" /> Add Experience
                </Button>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-8">
              <Button 
                variant="ghost" 
                onClick={() => setStep(Math.max(1, step - 1))}
                disabled={step === 1}
                className="gap-2"
              >
                <ChevronLeft className="w-4 h-4" /> Previous
              </Button>
              <Button 
                onClick={() => setStep(Math.min(4, step + 1))}
                className="gap-2"
              >
                {step === 4 ? 'Finish' : 'Next'} <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Preview Area */}
        <div className="w-1/2 bg-muted/20 p-8 overflow-y-auto flex justify-center">
          <div className="w-full max-w-[210mm] bg-white shadow-2xl min-h-[297mm] p-12 text-black font-serif">
            {/* CV Template Preview */}
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold uppercase tracking-widest mb-2">
                {formData.personalInfo.firstName || 'First'} {formData.personalInfo.lastName || 'Last'}
              </h1>
              <p className="text-sm text-gray-600">{formData.personalInfo.title || 'Professional Title'}</p>
              <div className="flex justify-center gap-4 text-xs text-gray-500 mt-2">
                <span>{formData.personalInfo.email || 'email@example.com'}</span>
                {formData.personalInfo.phone && (
                  <>
                    <span>•</span>
                    <span>{formData.personalInfo.phone}</span>
                  </>
                )}
                {formData.personalInfo.location && (
                  <>
                    <span>•</span>
                    <span>{formData.personalInfo.location}</span>
                  </>
                )}
              </div>
            </div>

            <div className="space-y-8">
              {formData.personalInfo.summary && (
                <section>
                  <h3 className="text-sm font-bold border-b border-gray-300 pb-1 mb-3 uppercase tracking-wider">Professional Summary</h3>
                  <p className="text-sm leading-relaxed text-gray-700 whitespace-pre-wrap">
                    {formData.personalInfo.summary}
                  </p>
                </section>
              )}

              {formData.experience.some(exp => exp.company || exp.role) && (
                <section>
                  <h3 className="text-sm font-bold border-b border-gray-300 pb-1 mb-3 uppercase tracking-wider">Experience</h3>
                  <div className="space-y-4">
                    {formData.experience.map((exp) => (
                      <div key={exp.id}>
                        <div className="flex justify-between font-bold text-sm">
                          <span>{exp.company || 'Company Name'}</span>
                          <span>{exp.period || 'Period'}</span>
                        </div>
                        <p className="text-xs italic text-gray-600 mb-2">{exp.role || 'Job Role'}</p>
                        {exp.achievements && (
                          <p className="text-sm text-gray-700 whitespace-pre-wrap">{exp.achievements}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {formData.skills.length > 0 && (
                <section>
                  <h3 className="text-sm font-bold border-b border-gray-300 pb-1 mb-3 uppercase tracking-wider">Skills</h3>
                  <div className="flex flex-wrap gap-2">
                    {formData.skills.map(skill => (
                      <span key={skill} className="text-xs px-2 py-1 bg-gray-100 rounded">{skill}</span>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
