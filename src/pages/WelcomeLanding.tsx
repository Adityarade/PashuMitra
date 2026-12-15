import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Shield, ArrowRight, Tractor, Stethoscope, Building2,
  UserPlus, LogIn, Brain, MapPin, Mic, FileText,
  CheckCircle, X, ChevronRight, Sparkles
} from 'lucide-react';

export default function WelcomeLanding() {
  const navigate = useNavigate();
  const [wizardOpen, setWizardOpen] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedRole, setSelectedRole] = useState<'farmer' | 'vet' | null>(null);

  const handleOpenGetStarted = () => {
    setSelectedRole(null);
    setStep(1);
    setWizardOpen(true);
  };

  const handleAdminLogin = () => {
    navigate('/login?role=officer&mode=login');
  };

  const handleCompleteWizard = (mode: 'register' | 'login') => {
    const role = selectedRole || 'farmer';
    setWizardOpen(false);
    navigate(`/login?role=${role}&mode=${mode}`);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans overflow-x-hidden">
      {/* ── Sticky Top Header ── */}
      <header className="sticky top-0 z-40 bg-slate-950/85 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-primary-600 flex items-center justify-center shadow-lg">
              <Shield size={20} className="text-white" />
            </div>
            <div>
              <h1 className="font-black text-white text-base leading-none tracking-tight">PashuMitra</h1>
              <p className="text-[9px] text-emerald-300 font-bold uppercase tracking-widest mt-0.5">Bio-Defense Network</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleAdminLogin}
              className="px-4 py-2 rounded-xl border border-white/20 text-xs sm:text-sm font-bold text-slate-200 hover:bg-white/10 transition-colors flex items-center gap-1.5"
            >
              <Building2 size={15} className="text-emerald-400" />
              <span>Admin Login</span>
            </button>
            <button
              onClick={handleOpenGetStarted}
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-black shadow-lg shadow-emerald-500/25 transition-all flex items-center gap-1.5"
            >
              <span>Get Started</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </header>

      {/* ── Hero Section ── */}
      <section className="relative py-20 sm:py-28 px-4 sm:px-6 overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-emerald-500/15 border border-emerald-400/30 rounded-full px-4 py-1.5 mb-6">
            <Sparkles size={14} className="text-emerald-400" />
            <span className="text-xs font-bold text-emerald-300 uppercase tracking-wider">Smart India Hackathon 2026 · Livestock Bio-Defense</span>
          </div>
          <h2 className="text-4xl sm:text-6xl font-black tracking-tight leading-[1.1] mb-6">
            AI-Powered Protection for<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-teal-200">
              India&apos;s Livestock Economy
            </span>
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            Detect Foot-and-Mouth Disease &amp; Lumpy Skin Disease early with AI vision triage, voice-enabled Pashu Sahayak in Hindi, Marathi &amp; English, and real-time village bio-surveillance.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={handleOpenGetStarted}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-base shadow-xl shadow-emerald-500/25 transition-all flex items-center justify-center gap-2"
            >
              Get Started <ArrowRight size={18} />
            </button>
            <button
              onClick={handleAdminLogin}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 text-white font-bold text-base transition-all flex items-center justify-center gap-2"
            >
              <Building2 size={18} className="text-emerald-400" /> Super Admin / Officer Login
            </button>
          </div>
        </div>
      </section>

      {/* ── Scrollable Platform Features ── */}
      <section className="py-16 px-4 sm:px-6 border-t border-white/10 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-black mb-3">Built for Farmers, Vets &amp; District Command</h3>
            <p className="text-slate-400 text-sm max-w-xl mx-auto">
              Scroll through the core bio-defense modules powering PashuMitra across rural India.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: <Brain size={24} className="text-emerald-400" />,
                title: 'AI Disease Triage',
                desc: 'Capture symptom photos for instant FMD, LSD &amp; HS detection with confidence scoring.'
              },
              {
                icon: <Mic size={24} className="text-teal-300" />,
                title: 'Voice Pashu Sahayak',
                desc: 'Speak in Hindi, Marathi, or English — AI listens and responds audibly in your language.'
              },
              {
                icon: <MapPin size={24} className="text-amber-400" />,
                title: 'Outbreak Radar',
                desc: 'Real-time village cluster monitoring, 500m quarantine rings, and SIR epidemic forecasting.'
              },
              {
                icon: <FileText size={24} className="text-sky-400" />,
                title: 'INAPH Herd Records',
                desc: 'Digital RFID health books, vaccination schedules, and milk withdrawal lockdown timers.'
              }
            ].map((f) => (
              <div key={f.title} className="bg-white/5 border border-white/10 rounded-3xl p-6 hover:bg-white/10 transition-colors">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                  {f.icon}
                </div>
                <h4 className="font-black text-lg mb-2">{f.title}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="py-16 px-4 sm:px-6 border-t border-white/10 text-center">
        <div className="max-w-2xl mx-auto">
          <CheckCircle size={32} className="text-emerald-400 mx-auto mb-4" />
          <h3 className="text-2xl sm:text-3xl font-black mb-3">Ready to Protect Your Herd?</h3>
          <p className="text-slate-400 text-sm mb-6">
            Choose your role as a Farmer or Field Vet, or sign in as a District / Super Admin.
          </p>
          <button
            onClick={handleOpenGetStarted}
            className="px-8 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm shadow-lg transition-all inline-flex items-center gap-2"
          >
            Get Started Now <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {/* ── Step-by-Step Get Started Wizard Modal ── */}
      {wizardOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white text-gray-900 rounded-3xl max-w-md w-full shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-primary-900 to-primary-700 px-6 py-4 flex items-center justify-between text-white">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-emerald-300">Step {step} of 2</p>
                <h3 className="font-black text-lg">
                  {step === 1 ? 'Select Your Role' : 'Account Status'}
                </h3>
              </div>
              <button onClick={() => setWizardOpen(false)} className="p-1 rounded-lg hover:bg-white/10">
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {step === 1 ? (
                <>
                  <p className="text-sm text-gray-600 font-medium">Who are you signing in as?</p>
                  <button
                    onClick={() => setSelectedRole('farmer')}
                    className={`w-full p-4 rounded-2xl border-2 text-left flex items-center gap-4 transition-all ${
                      selectedRole === 'farmer' ? 'border-primary-600 bg-primary-50' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center flex-shrink-0">
                      <Tractor size={24} />
                    </div>
                    <div className="flex-1">
                      <p className="font-black text-gray-900">Farmer (Pashu Palan)</p>
                      <p className="text-xs text-gray-500">Livestock owner &amp; farm manager</p>
                    </div>
                    <ChevronRight size={18} className="text-gray-400" />
                  </button>

                  <button
                    onClick={() => setSelectedRole('vet')}
                    className={`w-full p-4 rounded-2xl border-2 text-left flex items-center gap-4 transition-all ${
                      selectedRole === 'vet' ? 'border-primary-600 bg-primary-50' : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0">
                      <Stethoscope size={24} />
                    </div>
                    <div className="flex-1">
                      <p className="font-black text-gray-900">Field Vet (Veterinarian)</p>
                      <p className="text-xs text-gray-500">Licensed veterinary officer</p>
                    </div>
                    <ChevronRight size={18} className="text-gray-400" />
                  </button>

                  <button
                    disabled={!selectedRole}
                    onClick={() => setStep(2)}
                    className="w-full py-3.5 rounded-2xl bg-primary-800 hover:bg-primary-900 disabled:opacity-40 text-white font-bold text-sm transition-all flex items-center justify-center gap-2 mt-2"
                  >
                    Next <ArrowRight size={16} />
                  </button>
                </>
              ) : (
                <>
                  <p className="text-sm text-gray-600 font-medium">
                    Continue as <span className="font-bold text-primary-800 capitalize">{selectedRole}</span>:
                  </p>
                  <button
                    onClick={() => handleCompleteWizard('register')}
                    className="w-full p-4 rounded-2xl border-2 border-gray-200 hover:border-primary-600 hover:bg-primary-50 text-left flex items-center gap-4 transition-all"
                  >
                    <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0">
                      <UserPlus size={22} />
                    </div>
                    <div className="flex-1">
                      <p className="font-black text-gray-900">New User Registration</p>
                      <p className="text-xs text-gray-500">Create a new PashuMitra account</p>
                    </div>
                    <ChevronRight size={18} className="text-gray-400" />
                  </button>

                  <button
                    onClick={() => handleCompleteWizard('login')}
                    className="w-full p-4 rounded-2xl border-2 border-gray-200 hover:border-primary-600 hover:bg-primary-50 text-left flex items-center gap-4 transition-all"
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary-100 text-primary-700 flex items-center justify-center flex-shrink-0">
                      <LogIn size={22} />
                    </div>
                    <div className="flex-1">
                      <p className="font-black text-gray-900">Existing User Sign In</p>
                      <p className="text-xs text-gray-500">Sign in with your mobile or ID</p>
                    </div>
                    <ChevronRight size={18} className="text-gray-400" />
                  </button>

                  <button
                    onClick={() => setStep(1)}
                    className="w-full py-2.5 text-xs font-bold text-gray-500 hover:text-gray-800"
                  >
                    ← Back to Role Selection
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
