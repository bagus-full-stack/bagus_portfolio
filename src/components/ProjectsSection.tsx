import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Code2, ChevronLeft, ChevronRight } from 'lucide-react';
import { Project } from '../types';
import { SupabaseService } from '../services/supabase.service';
import { toast } from 'sonner';
import { useTranslation } from '../hooks/useTranslation';
import { useSectionTracker } from '../hooks/useSectionTracker';
import { useLocalizedField } from '../hooks/useLocalizedField';

const PAGE_SIZE = 6; // 3 columns x 2 rows on desktop

export function ProjectsSection() {
  const sectionRef = useSectionTracker('Projects');
  const { t: translate } = useTranslation();
  const { t } = useLocalizedField();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const [filter, setFilter] = useState<string>('all');
  const [page, setPage] = useState(1);

  useEffect(() => {
    let mounted = true;
    
    async function loadProjects() {
      try {
        const data = await SupabaseService.getProjects();
        if (mounted) {
          setProjects(data);
          setLoading(false);
        }
      } catch (err) {
        if (mounted) {
          setError(true);
          setLoading(false);
          toast.error(translate('projects.error'));
        }
      }
    }
    
    loadProjects();
    return () => { mounted = false; };
  }, [translate]);

  const allStacks = useMemo(() => Array.from(new Set(projects.flatMap(p => p.stack))), [projects]);
  const filters = [{ id: 'all', label: translate('projects.filter.all') }, ...allStacks.map(s => ({ id: s, label: s }))];

  const filteredProjects = projects.filter(
    p => filter === 'all' || p.stack.includes(filter)
  );

  const pageCount = Math.max(1, Math.ceil(filteredProjects.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const pagedProjects = filteredProjects.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const goToPage = (n: number) => {
    setPage(n);
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (error) {
    return (
      <section id="projects" ref={sectionRef as any} className="py-24 bg-bg-card/20 border-t border-white/5">
         <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-sm text-sm font-inter">
            {translate('projects.error')}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="py-24 bg-bg-card/20 border-t border-white/5">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <h2 className="font-space text-3xl md:text-4xl font-bold text-text-primary">{translate('projects.title')}</h2>
          
          {!loading && (
            <div className="flex flex-wrap gap-2">
              {filters.map(f => (
                <button
                  key={f.id}
                  onClick={() => { setFilter(f.id); setPage(1); }}
                  className={`px-4 py-1.5 rounded-full text-sm font-inter transition-colors duration-200 ${
                    filter === f.id
                      ? 'bg-accent-ocre text-bg-primary font-medium'
                      : 'border border-text-muted/30 text-text-muted hover:border-text-muted hover:text-text-primary'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map(i => (
              <div key={i} className="flex flex-col rounded-xl border border-white/5 bg-bg-card overflow-hidden">
                <div className="aspect-video bg-bg-primary animate-pulse"></div>
                <div className="p-6 space-y-4">
                  <div className="h-6 bg-bg-primary rounded w-3/4 animate-pulse"></div>
                  <div className="space-y-2">
                    <div className="h-4 bg-bg-primary rounded w-full animate-pulse"></div>
                    <div className="h-4 bg-bg-primary rounded w-5/6 animate-pulse"></div>
                  </div>
                  <div className="flex gap-2 pt-4">
                    <div className="h-6 bg-bg-primary rounded w-16 animate-pulse"></div>
                    <div className="h-6 bg-bg-primary rounded w-16 animate-pulse"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="py-20 text-center text-text-muted font-inter italic">
            {translate('projects.empty.filter')}
          </div>
        ) : (
          <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {pagedProjects.map(project => (
              <div
                key={project.id}
                className="group flex flex-col rounded-xl border border-white/5 bg-bg-card overflow-hidden hover:border-accent-ocre transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)]"
              >
                <div className="aspect-video bg-bg-primary relative flex items-center justify-center overflow-hidden">
                  {project.cover_image ? (
                    <img src={project.cover_image} alt={translate('projects.cover_alt', { title: project.title })} className="w-full h-full object-cover" loading="lazy" width={400} height={225} />
                  ) : (
                    <Code2 className="w-12 h-12 text-text-muted/30" />
                  )}
                </div>
                
                <div className="flex flex-col flex-grow p-6">
                  <h3 className="font-space text-xl font-semibold text-text-primary mb-3 group-hover:text-accent-cyan transition-colors">
                    {t(project, 'title')}
                  </h3>
                  
                  <p className="font-inter text-text-muted text-sm line-clamp-2 mb-6 flex-grow">
                    {t(project, 'description')}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.stack.slice(0, 3).map(tech => (
                      <span key={tech} className="font-mono text-[11px] text-text-muted bg-bg-primary px-2 py-1 rounded">
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 3 && (
                      <span className="font-mono text-[11px] text-text-muted bg-bg-primary px-2 py-1 rounded">
                        +{project.stack.length - 3}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-auto">
                    {project.status === 'conception' ? (
                      <span className="text-sm font-inter text-text-muted italic">
                        {translate('projects.in_progress')}
                      </span>
                    ) : (
                      <Link
                        to={`/projects/${project.slug}`}
                        className="text-sm font-inter font-medium text-text-primary hover:text-accent-ocre transition-colors"
                      >
                        {translate('projects.card.case')} →
                      </Link>
                    )}
                    
                    <div className="flex items-center gap-4">
                      {project.status === 'conception' && (
                        <span className="flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-[JetBrains_Mono] bg-[#8B94A3]/20 border border-[#8B94A3]/40 text-[#8B94A3]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#8B94A3] animate-pulse" />
                          En conception
                        </span>
                      )}
                      {project.github_url && (
                        <a
                          href={project.github_url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-text-muted hover:text-text-primary transition-colors"
                          title={translate('projects.card.github')}
                        >
                          <ExternalLink size={18} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {pageCount > 1 && (
            <nav className="flex items-center justify-center gap-2 mt-12" aria-label={translate('projects.pagination')}>
              <button
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                aria-label={translate('projects.prev_page')}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-text-primary hover:text-accent-ocre hover:border-accent-ocre transition-colors disabled:opacity-30 disabled:hover:border-white/10 disabled:hover:text-text-primary"
              >
                <ChevronLeft size={20} />
              </button>
              {Array.from({ length: pageCount }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => goToPage(i + 1)}
                  aria-label={`Page ${i + 1}`}
                  aria-current={currentPage === i + 1 ? 'page' : undefined}
                  className={`w-10 h-10 rounded-full text-sm font-mono transition-colors ${
                    currentPage === i + 1
                      ? 'bg-accent-ocre text-bg-primary font-medium'
                      : 'border border-white/10 text-text-muted hover:text-text-primary hover:border-text-muted'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === pageCount}
                aria-label={translate('projects.next_page')}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-text-primary hover:text-accent-ocre hover:border-accent-ocre transition-colors disabled:opacity-30 disabled:hover:border-white/10 disabled:hover:text-text-primary"
              >
                <ChevronRight size={20} />
              </button>
            </nav>
          )}
          </>
        )}
      </div>
    </section>
  );
}
