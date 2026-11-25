import React from 'react';
import { Github, ExternalLink, Download, Type, ImageIcon, Scan, Paintbrush, Zap, Layers, Brain, Cpu, Monitor, Package, CheckCircle2, AlertTriangle } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { useTranslation } from '../hooks/useTranslation';

export function SimpsonsAIPage() {
  const { t } = useTranslation();
  return (
    <div className="min-h-screen bg-bg-primary text-text-primary selection:bg-accent-ocre/30">
      <SEOHead meta={{
        title: "Simpsons AI Generator — Assami Baga",
        description: t('simpsons.meta_desc'),
        url: "https://assamibaga.com/projects/simpsons-ai",
        structuredData: {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          "name": "Simpsons AI Generator",
          "description": t('simpsons.tagline'),
          "url": "https://assamibaga.com/projects/simpsons-ai",
          "author": {
            "@type": "Person",
            "name": "Assami Baga"
          },
          "applicationCategory": "MultimediaApplication",
          "programmingLanguage": [
            "Python", "TypeScript"
          ],
          "runtimePlatform": "CUDA, PyTorch"
        }
      }} />

      {/* Hero Section */}
      <section className="relative pt-32 pb-24 px-6 md:px-12 lg:px-24 overflow-hidden border-b border-border-color">
        {/* SVG Concentric Circles Background */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
          {[200, 350, 500, 650].map((r, i) => (
            <circle
              key={i}
              cx="50%" cy="50%"
              r={r}
              fill="none"
              stroke="#FED549"
              strokeWidth="1"
              opacity={0.04 - i * 0.008}
            />
          ))}
        </svg>

        <div className="relative z-10 max-w-[1440px] mx-auto flex flex-col items-center text-center">
          <span className="inline-flex items-center px-3 py-1 mb-8 rounded-full text-sm font-[JetBrains_Mono] bg-accent-cyan/20 border border-accent-cyan text-accent-cyan">
            {t('simpsons.completed')}
          </span>
          <h1 className="font-space text-4xl md:text-5xl lg:text-[56px] font-bold text-text-primary mb-6 leading-tight">
            Simpsons AI Generator
          </h1>
          <p className="font-inter text-xl text-text-muted max-w-2xl mb-10">
            {t('simpsons.tagline')}
          </p>
          
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="https://github.com/bagus-full-stack" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-3 rounded-lg border border-text-muted text-text-muted hover:text-text-primary hover:border-text-primary transition-colors font-medium">
              <Github className="w-5 h-5" />
              {t('simpsons.view_github')}
            </a>
            <a href="#" className="flex items-center gap-2 px-6 py-3 rounded-lg border border-text-muted text-text-muted hover:text-text-primary hover:border-text-primary transition-colors font-medium">
              <ExternalLink className="w-5 h-5" />
              {t('simpsons.read_docs')}
            </a>
            <a href="https://simpsons.assamibaga.com/" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-3 rounded-lg bg-accent-ocre text-bg-primary font-bold hover:bg-accent-ocre/90 transition-colors">
              {t('simpsons.view_demo')}
            </a>
          </div>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-24 space-y-32">

        {/* 4 Modes de génération */}
        <section>
          <div className="mb-12">
            <h2 className="font-space text-3xl font-bold text-text-primary mb-4">{t('simpsons.modes_title')}</h2>
            <p className="font-inter text-text-muted text-lg">{t('simpsons.modes_sub')}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1 */}
            <div className="bg-bg-card border border-border-color rounded-xl p-6 hover:border-accent-ocre/30 transition-colors duration-200">
              <div className="w-12 h-12 rounded-full bg-[#3B82F6]/10 flex items-center justify-center mb-6">
                <Type className="w-6 h-6 text-[#3B82F6]" />
              </div>
              <h3 className="font-space text-xl font-semibold mb-3">{t('simpsons.m1_title')}</h3>
              <p className="text-text-muted mb-6 line-clamp-3">
                {t('simpsons.m1_desc')}
              </p>
              <span className="font-[JetBrains_Mono] text-xs text-text-muted">Stable Diffusion + LoRA</span>
            </div>

            {/* Card 2 */}
            <div className="bg-bg-card border border-border-color rounded-xl p-6 hover:border-accent-ocre/30 transition-colors duration-200">
              <div className="w-12 h-12 rounded-full bg-[#8B5CF6]/10 flex items-center justify-center mb-6">
                <ImageIcon className="w-6 h-6 text-[#8B5CF6]" />
              </div>
              <h3 className="font-space text-xl font-semibold mb-3">{t('simpsons.m2_title')}</h3>
              <p className="text-text-muted mb-6 line-clamp-3">
                {t('simpsons.m2_desc')}
              </p>
              <span className="font-[JetBrains_Mono] text-xs text-text-muted">Img2Img + LoRA</span>
            </div>

            {/* Card 3 */}
            <div className="bg-bg-card border border-border-color rounded-xl p-6 hover:border-accent-ocre/30 transition-colors duration-200">
              <div className="w-12 h-12 rounded-full bg-[#EC4899]/10 flex items-center justify-center mb-6">
                <Scan className="w-6 h-6 text-[#EC4899]" />
              </div>
              <h3 className="font-space text-xl font-semibold mb-3">{t('simpsons.m3_title')}</h3>
              <p className="text-text-muted mb-6 line-clamp-3">
                {t('simpsons.m3_desc')}
              </p>
              <span className="font-[JetBrains_Mono] text-xs text-text-muted">ControlNet Canny + OpenCV</span>
            </div>

            {/* Card 4 */}
            <div className="bg-bg-card border border-border-color rounded-xl p-6 hover:border-accent-ocre/30 transition-colors duration-200">
              <div className="w-12 h-12 rounded-full bg-[#10B981]/10 flex items-center justify-center mb-6">
                <Paintbrush className="w-6 h-6 text-[#10B981]" />
              </div>
              <h3 className="font-space text-xl font-semibold mb-3">{t('simpsons.m4_title')}</h3>
              <p className="text-text-muted mb-6 line-clamp-3">
                {t('simpsons.m4_desc')}
              </p>
              <span className="font-[JetBrains_Mono] text-xs text-text-muted">Inpainting + Canvas API</span>
            </div>
          </div>
        </section>

        {/* Architecture système */}
        <section>
          <div className="mb-12">
            <h2 className="font-space text-3xl font-bold text-text-primary mb-4">{t('simpsons.arch_title')}</h2>
          </div>
          <div className="bg-bg-card border border-border-color rounded-xl p-8 overflow-x-auto">
            <div className="min-w-[800px]">
              <svg viewBox="0 0 800 320" width="100%" className="font-[JetBrains_Mono]">
                <defs>
                  <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#2DD4BF" />
                  </marker>
                </defs>

                {/* Nodes */}
                <rect x="50" y="130" width="180" height="60" rx="8" fill="#141B22" stroke="#2DD4BF" strokeWidth="2" />
                <text x="140" y="155" textAnchor="middle" fill="#EDEFF2" className="font-space font-semibold text-sm">Next.js 14 Frontend</text>
                <text x="140" y="175" textAnchor="middle" fill="#8B94A3" className="text-[10px]">React, Tailwind</text>

                <rect x="310" y="130" width="180" height="60" rx="8" fill="#141B22" stroke="#2DD4BF" strokeWidth="2" />
                <text x="400" y="155" textAnchor="middle" fill="#EDEFF2" className="font-space font-semibold text-sm">FastAPI Backend</text>
                <text x="400" y="175" textAnchor="middle" fill="#8B94A3" className="text-[10px]">Python 3.10</text>

                <rect x="570" y="130" width="180" height="60" rx="8" fill="#141B22" stroke="#2DD4BF" strokeWidth="2" />
                <text x="660" y="155" textAnchor="middle" fill="#EDEFF2" className="font-space font-semibold text-sm">Stable Diffusion v1.5</text>
                <text x="660" y="175" textAnchor="middle" fill="#8B94A3" className="text-[10px]">PyTorch/CUDA</text>

                {/* Plugins to SD */}
                <rect x="570" y="20" width="180" height="30" rx="4" fill="#141B22" stroke="#8B94A3" strokeWidth="1" strokeDasharray="4 4" />
                <text x="660" y="40" textAnchor="middle" fill="#8B94A3" className="text-[10px]">LoRA Simpsons</text>

                <rect x="570" y="60" width="180" height="30" rx="4" fill="#141B22" stroke="#8B94A3" strokeWidth="1" strokeDasharray="4 4" />
                <text x="660" y="80" textAnchor="middle" fill="#8B94A3" className="text-[10px]">LCM-LoRA (Turbo)</text>

                <rect x="570" y="220" width="180" height="30" rx="4" fill="#141B22" stroke="#8B94A3" strokeWidth="1" strokeDasharray="4 4" />
                <text x="660" y="240" textAnchor="middle" fill="#8B94A3" className="text-[10px]">ControlNet Canny</text>

                <rect x="570" y="260" width="180" height="30" rx="4" fill="#141B22" stroke="#8B94A3" strokeWidth="1" strokeDasharray="4 4" />
                <text x="660" y="280" textAnchor="middle" fill="#8B94A3" className="text-[10px]">Inpainting Pipeline</text>

                {/* Edges */}
                <line x1="230" y1="160" x2="300" y2="160" stroke="#2DD4BF" strokeWidth="2" markerEnd="url(#arrow)" />
                <text x="265" y="150" textAnchor="middle" fill="#8B94A3" className="text-[10px]">HTTP/REST</text>

                <line x1="490" y1="160" x2="560" y2="160" stroke="#2DD4BF" strokeWidth="2" markerEnd="url(#arrow)" />
                <text x="525" y="150" textAnchor="middle" fill="#8B94A3" className="text-[10px]">Pipeline Call</text>

                <line x1="660" y1="130" x2="660" y2="55" stroke="#8B94A3" strokeWidth="1" strokeDasharray="2 2" />
                <line x1="660" y1="130" x2="660" y2="95" stroke="#8B94A3" strokeWidth="1" strokeDasharray="2 2" />
                <line x1="660" y1="190" x2="660" y2="215" stroke="#8B94A3" strokeWidth="1" strokeDasharray="2 2" />
                <line x1="660" y1="190" x2="660" y2="255" stroke="#8B94A3" strokeWidth="1" strokeDasharray="2 2" />
              </svg>
            </div>
          </div>
        </section>

        {/* Métriques */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-bg-card border border-border-color rounded-xl p-6 text-center">
            <Zap className="w-8 h-8 text-accent-ocre mx-auto mb-4" />
            <div className="font-space text-4xl md:text-5xl font-bold text-text-primary mb-2">~1s</div>
            <div className="font-[JetBrains_Mono] text-xs text-text-muted">{t('simpsons.turbo')}</div>
          </div>
          <div className="bg-bg-card border border-border-color rounded-xl p-6 text-center">
            <Layers className="w-8 h-8 text-accent-cyan mx-auto mb-4" />
            <div className="font-space text-4xl md:text-5xl font-bold text-text-primary mb-2">4</div>
            <div className="font-[JetBrains_Mono] text-xs text-text-muted">{t('simpsons.gen_modes')}</div>
          </div>
          <div className="bg-bg-card border border-border-color rounded-xl p-6 text-center">
            <Brain className="w-8 h-8 text-accent-cyan mx-auto mb-4" />
            <div className="font-space text-4xl md:text-5xl font-bold text-text-primary mb-2">v1.5</div>
            <div className="font-[JetBrains_Mono] text-xs text-text-muted">{t('simpsons.sd_base')}</div>
          </div>
          <div className="bg-bg-card border border-border-color rounded-xl p-6 text-center">
            <Cpu className="w-8 h-8 text-accent-ocre mx-auto mb-4" />
            <div className="font-space text-4xl md:text-5xl font-bold text-text-primary mb-2">CUDA</div>
            <div className="font-[JetBrains_Mono] text-xs text-text-muted">{t('simpsons.gpu_accel')}</div>
          </div>
        </section>

        {/* Stack Technique */}
        <section>
          <div className="mb-12">
            <h2 className="font-space text-3xl font-bold text-text-primary mb-4">{t('simpsons.stack_title')}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-4">
              <h3 className="font-space font-semibold text-lg border-b border-border-color pb-2">Frontend</h3>
              <div className="flex flex-wrap gap-2">
                {['Next.js 14', 'TypeScript', 'TailwindCSS', 'Canvas API', 'MediaDevices API'].map(tag => (
                  <span key={tag} className="bg-bg-card border border-border-color text-text-muted font-[JetBrains_Mono] text-xs rounded-full px-3 py-1">{tag}</span>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="font-space font-semibold text-lg border-b border-border-color pb-2">Backend</h3>
              <div className="flex flex-wrap gap-2">
                {['FastAPI', 'Python 3.10', 'Uvicorn'].map(tag => (
                  <span key={tag} className="bg-bg-card border border-border-color text-text-muted font-[JetBrains_Mono] text-xs rounded-full px-3 py-1">{tag}</span>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="font-space font-semibold text-lg border-b border-border-color pb-2">{t('simpsons.ai_models')}</h3>
              <div className="flex flex-wrap gap-2">
                {['PyTorch', 'CUDA', 'Diffusers (HuggingFace)', 'Stable Diffusion v1.5', 'LoRA', 'LCM-LoRA', 'ControlNet Canny'].map(tag => (
                  <span key={tag} className="bg-bg-card border border-border-color text-text-muted font-[JetBrains_Mono] text-xs rounded-full px-3 py-1">{tag}</span>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="font-space font-semibold text-lg border-b border-border-color pb-2">{t('simpsons.image_processing')}</h3>
              <div className="flex flex-wrap gap-2">
                {['OpenCV', 'PIL', 'NumPy'].map(tag => (
                  <span key={tag} className="bg-bg-card border border-border-color text-text-muted font-[JetBrains_Mono] text-xs rounded-full px-3 py-1">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Dépannage */}
        <section>
          <div className="mb-12">
            <h2 className="font-space text-3xl font-bold text-text-primary mb-4">{t('simpsons.issues_title')}</h2>
            <p className="font-inter text-text-muted text-lg">{t('simpsons.issues_sub')}</p>
          </div>
          
          <div className="bg-bg-card border border-border-color rounded-xl overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="bg-bg-card border-b border-border-color text-text-muted font-[JetBrains_Mono] text-sm">
                  <th className="p-4 font-normal">{t('simpsons.col_error')}</th>
                  <th className="p-4 font-normal">{t('simpsons.col_cause')}</th>
                  <th className="p-4 font-normal">{t('simpsons.col_solution')}</th>
                  <th className="p-4 font-normal">{t('simpsons.col_status')}</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr className="border-b border-border-color hover:bg-bg-primary/30 transition-colors">
                  <td className="p-4 font-medium">CUDA not available</td>
                  <td className="p-4 text-text-muted">{t('simpsons.i1_cause')}</td>
                  <td className="p-4 text-text-muted font-[JetBrains_Mono] text-xs">{t('simpsons.i1_fix')}</td>
                  <td className="p-4">
                    <span className="inline-flex items-center gap-1 text-green-400 bg-green-400/10 px-2 py-1 rounded-full text-xs">
                      <CheckCircle2 className="w-3 h-3" /> {t('simpsons.resolved')}
                    </span>
                  </td>
                </tr>
                <tr className="border-b border-border-color hover:bg-bg-primary/30 transition-colors bg-bg-primary/20">
                  <td className="p-4 font-medium">AttributeError mediapipe</td>
                  <td className="p-4 text-text-muted">{t('simpsons.i2_cause')}</td>
                  <td className="p-4 text-text-muted font-[JetBrains_Mono] text-xs">pip uninstall mediapipe controlnet_aux</td>
                  <td className="p-4">
                    <span className="inline-flex items-center gap-1 text-green-400 bg-green-400/10 px-2 py-1 rounded-full text-xs">
                      <CheckCircle2 className="w-3 h-3" /> {t('simpsons.resolved')}
                    </span>
                  </td>
                </tr>
                <tr className="border-b border-border-color hover:bg-bg-primary/30 transition-colors">
                  <td className="p-4 font-medium">{t('simpsons.i3_error')}</td>
                  <td className="p-4 text-text-muted">{t('simpsons.i3_cause')}</td>
                  <td className="p-4 text-text-muted">{t('simpsons.i3_fix')}</td>
                  <td className="p-4">
                    <span className="inline-flex items-center gap-1 text-green-400 bg-green-400/10 px-2 py-1 rounded-full text-xs">
                      <CheckCircle2 className="w-3 h-3" /> {t('simpsons.resolved')}
                    </span>
                  </td>
                </tr>
                <tr className="hover:bg-bg-primary/30 transition-colors bg-bg-primary/20">
                  <td className="p-4 font-medium">Out of Memory (OOM)</td>
                  <td className="p-4 text-text-muted">{t('simpsons.i4_cause')}</td>
                  <td className="p-4 text-text-muted">{t('simpsons.i4_fix')}</td>
                  <td className="p-4">
                    <span className="inline-flex items-center gap-1 text-orange-400 bg-orange-400/10 px-2 py-1 rounded-full text-xs">
                      <AlertTriangle className="w-3 h-3" /> {t('simpsons.known')}
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Prérequis */}
        <section>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-bg-card border border-border-color rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Monitor className="w-6 h-6 text-text-primary" />
                <h3 className="font-space font-semibold text-lg">{t('simpsons.req_system')}</h3>
              </div>
              <ul className="space-y-2 text-text-muted text-sm">
                <li>{t('simpsons.req_system_1')}</li>
                <li>{t('simpsons.req_system_2')}</li>
              </ul>
            </div>
            <div className="bg-bg-card border border-border-color rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Cpu className="w-6 h-6 text-accent-ocre" />
                <h3 className="font-space font-semibold text-lg">GPU</h3>
              </div>
              <ul className="space-y-2 text-text-muted text-sm">
                <li>{t('simpsons.req_gpu_1')}</li>
                <li>{t('simpsons.req_gpu_2')}</li>
                <li>{t('simpsons.req_gpu_3')}</li>
              </ul>
            </div>
            <div className="bg-bg-card border border-border-color rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <Package className="w-6 h-6 text-text-primary" />
                <h3 className="font-space font-semibold text-lg">{t('simpsons.req_software')}</h3>
              </div>
              <ul className="space-y-2 text-text-muted text-sm">
                <li>Node.js v18+</li>
                <li>Python 3.10</li>
                <li>pip + venv</li>
              </ul>
            </div>
          </div>
        </section>

      </div>

      {/* CTA Final */}
      <section className="bg-bg-card border-t border-border-color">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24 py-16 text-center">
          <h2 className="font-space text-3xl font-bold text-text-primary mb-4">{t('simpsons.cta_title')}</h2>
          <p className="font-inter text-text-muted text-lg max-w-2xl mx-auto mb-8">
            {t('simpsons.cta_desc')}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://github.com/bagus-full-stack" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-3 rounded-lg bg-accent-ocre text-bg-primary font-bold hover:bg-accent-ocre/90 transition-colors">
              <Github className="w-5 h-5" />
              {t('simpsons.view_github')}
            </a>
            <a href="#" className="flex items-center gap-2 px-6 py-3 rounded-lg border border-text-muted text-text-primary hover:border-text-primary hover:bg-bg-primary transition-colors font-medium">
              <Download className="w-5 h-5" />
              {t('simpsons.download_readme')}
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
