/**
 * LoginPageView Component - Pure presentational
 * 
 * Login form with email, password, reCAPTCHA and SSO options.
 * 100% responsive from 320px to desktop.
 * All data from props, no store access.
 */

import { useState } from 'react'
import { 
  FileText, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight,
  ShieldCheck,
  Building2
} from 'lucide-react'
import ReCAPTCHA from 'react-google-recaptcha'
import { ImageWithFallback } from '@/shared/components'

interface LoginPageViewProps {
  onSubmit: (email: string, password: string) => void
  isLoading: boolean
}

export function LoginPageView({ onSubmit, isLoading }: LoginPageViewProps) {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [captchaVerified, setCaptchaVerified] = useState(false)

  const isFormValid = email.trim() !== '' && password.trim() !== '' && captchaVerified

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (isFormValid && !isLoading) {
      onSubmit(email, password)
    }
  }

  const onCaptchaChange = (value: string | null) => {
    if (value) setCaptchaVerified(true)
  }

  return (
    <div className="min-h-screen w-full flex bg-background font-sans overflow-hidden">
      {/* Left Side: Branding and Info with Image & Gradient Overlay */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-between p-12 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1623907912478-225b48885012?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmFsJTIwZ2xhc3MlMjBidWlsZGluZyUyMHN1bnNldCUyMGZpbmFuY2V8ZW58MXx8fHwxNzcwODI2NTcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Corporate Architecture"
            className="w-full h-full object-cover"
          />
          {/* Complex Gradient Overlays for better depth and readability */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#1E3A8A]/95 via-[#1E3A8A]/80 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#1E3A8A] via-transparent to-transparent opacity-80"></div>
          <div className="absolute inset-0 bg-black/20"></div>
        </div>

        {/* Abstract background decorative elements */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/10 rounded-full -mr-48 -mt-48 blur-3xl z-[1]"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-xl">
              <FileText className="text-[#1E3A8A] w-7 h-7" />
            </div>
            <span className="text-3xl font-black tracking-tight text-white uppercase drop-shadow-sm">DocAnalysis</span>
          </div>
        </div>

        <div className="relative z-10 max-w-lg">
          <div className="inline-block px-3 py-1 bg-white/10 backdrop-blur-md rounded-full border border-white/20 mb-6">
            <span className="text-[10px] font-black text-white uppercase tracking-widest">Enterprise Suite 2026</span>
          </div>
          <h1 className="text-5xl font-black text-white leading-tight mb-6 drop-shadow-md">
            Inteligência contábil <br />
            <span className="text-blue-200">em cada detalhe.</span>
          </h1>
          <p className="text-blue-50/90 text-lg font-medium leading-relaxed drop-shadow-sm">
            A plataforma definitiva de auditoria e análise de documentos financeiros para o setor corporativo.
          </p>
          
          <div className="mt-12 grid grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur-lg p-5 rounded-2xl border border-white/10 shadow-2xl">
              <div className="text-white font-black text-2xl mb-1">99.8%</div>
              <div className="text-blue-100/60 text-[10px] font-bold uppercase tracking-widest">Precisão de Análise</div>
            </div>
            <div className="bg-white/10 backdrop-blur-lg p-5 rounded-2xl border border-white/10 shadow-2xl">
              <div className="text-white font-black text-2xl mb-1">+2.4M</div>
              <div className="text-blue-100/60 text-[10px] font-bold uppercase tracking-widest">Docs Processados</div>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-blue-200/60 text-[10px] font-bold tracking-widest uppercase">
          <span className="drop-shadow-sm">© 2026 DocAnalysis Accounting</span>
          <div className="flex gap-6">
            <span className="hover:text-white cursor-pointer transition-colors drop-shadow-sm">Termos</span>
            <span className="hover:text-white cursor-pointer transition-colors drop-shadow-sm">Privacidade</span>
          </div>
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 relative bg-white">
        <div className="w-full max-w-md">
          <div className="mb-10 text-center lg:text-left">
            <div className="lg:hidden flex items-center justify-center gap-2 mb-8">
              <div className="w-10 h-10 bg-[#1E3A8A] rounded-xl flex items-center justify-center">
                <FileText className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-black text-[#1E3A8A]">DocAnalysis</span>
            </div>
            <h2 className="text-3xl font-black text-foreground mb-2 tracking-tight">Acesso à Plataforma</h2>
            <p className="text-muted-foreground font-medium">Entre com suas credenciais corporativas</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <label 
                htmlFor="email"
                className="text-[10px] font-black text-muted-foreground uppercase tracking-widest ml-1"
              >
                E-mail Institucional
              </label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-[#1E3A8A] transition-colors" />
                <input
                  id="email"
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-secondary border-2 border-transparent focus:border-[#1E3A8A]/20 focus:bg-white rounded-2xl py-4 pl-12 pr-4 outline-none transition-all font-bold text-sm shadow-sm"
                  placeholder="exemplo@empresa.com"
                  required
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between ml-1">
                <label 
                  htmlFor="password"
                  className="text-[10px] font-black text-muted-foreground uppercase tracking-widest"
                >
                  Senha de Acesso
                </label>
                <button 
                  type="button" 
                  className="text-[10px] font-black text-[#1E3A8A] uppercase hover:underline"
                  aria-label="Recuperar senha"
                >
                  Recuperar senha
                </button>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-[#1E3A8A] transition-colors" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-secondary border-2 border-transparent focus:border-[#1E3A8A]/20 focus:bg-white rounded-2xl py-4 pl-12 pr-12 outline-none transition-all font-bold text-sm shadow-sm"
                  placeholder="Sua senha"
                  required
                  autoComplete="current-password"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="py-2 flex justify-center">
              <div className="bg-secondary/50 rounded-xl p-2 border border-border inline-block">
                <ReCAPTCHA
                  sitekey="6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"
                  onChange={onCaptchaChange}
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={!isFormValid || isLoading}
              className={`w-full bg-[#1E3A8A] text-white rounded-2xl py-4 font-black flex items-center justify-center gap-2 transition-all shadow-xl shadow-blue-900/20 active:scale-[0.98] ${
                (!isFormValid || isLoading) ? 'opacity-50 cursor-not-allowed grayscale' : 'hover:bg-[#1E3A8A]/95 hover:shadow-2xl hover:shadow-blue-900/30'
              }`}
              aria-label="Autenticar"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" aria-label="Carregando" />
                  <span>AUTENTICANDO...</span>
                </>
              ) : (
                <>
                  AUTENTICAR AGORA
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="h-px bg-border flex-1"></div>
              <span className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.2em]">ou acesso rápido</span>
              <div className="h-px bg-border flex-1"></div>
            </div>
            
            <button 
              type="button"
              className="w-full bg-white border-2 border-border hover:border-[#1E3A8A]/30 rounded-2xl py-3.5 flex items-center justify-center gap-3 transition-all group"
              aria-label="Login corporativo via SSO"
            >
              <Building2 className="w-5 h-5 text-muted-foreground group-hover:text-[#1E3A8A] transition-colors" />
              <span className="text-sm font-bold text-foreground tracking-tight">Login corporativo via SSO</span>
            </button>
          </div>

          <div className="mt-10 flex items-center justify-center gap-2 text-muted-foreground">
            <ShieldCheck className="w-4 h-4 text-green-600" />
            <span className="text-[9px] font-bold uppercase tracking-widest opacity-60">Sessão protegida por criptografia de ponta a ponta</span>
          </div>
        </div>
      </div>
    </div>
  )
}
