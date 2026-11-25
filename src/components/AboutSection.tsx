import React, { useState, useEffect } from 'react';
import { MapPin, Linkedin } from 'lucide-react';
import { Profile, Experience, Project } from '../types';
import { SupabaseService } from '../services/supabase.service';
import { toast } from 'sonner';
import { useLocalizedField } from '../hooks/useLocalizedField';
import { useTranslation } from '../hooks/useTranslation';

export function AboutSection() {
  const { t } = useLocalizedField();
  const { t: tr } = useTranslation();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    let mounted = true;
    
    async function loadProfile() {
      try {
        const [data, exps, projs] = await Promise.all([
          SupabaseService.getProfile(),
          SupabaseService.getExperiences(),
          SupabaseService.getProjects()
        ]);
        if (mounted) {
          setProfile(data);
          setExperiences(exps);
          setProjects(projs);
          setLoading(false);
        }
      } catch (err) {
        if (mounted) {
          setError(true);
          setLoading(false);
          toast.error(tr('about.toast_error'));
        }
      }
    }
    
    loadProfile();
    return () => { mounted = false; };
  }, []);

  // Manual value (admin profile) wins; otherwise computed from the data
  const firstYear = Math.min(...experiences.filter(e => e.type === 'pro').map(e => Number(e.start_date?.match(/\d{4}/)?.[0])).filter(Boolean));
  const computedYears = Number.isFinite(firstYear) ? new Date().getFullYear() - firstYear : null;
  const years = profile?.years_experience_override ?? computedYears;
  const deployed = profile?.projects_count_override ?? projects.filter(p => p.status === 'production').length;

  if (error) {
    return (
      <section id="about" className="py-24 bg-bg-primary border-t border-white/5">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
          <p className="text-text-muted text-sm italic">{tr('about.load_error')}</p>
        </div>
      </section>
    );
  }

  return (
    <section id="about" className="py-24 bg-bg-card/30 border-t border-white/5">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
        <h2 className="font-space text-3xl md:text-4xl font-bold text-text-primary mb-12">{tr('about.title')}</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          {/* Photo Column */}
          <div className="md:col-span-4 flex justify-center md:justify-start">
            {loading || !profile ? (
              <div className="w-48 h-48 rounded-full bg-bg-card animate-pulse border-2 border-transparent"></div>
            ) : (
              <div className="relative w-48 h-48 rounded-full border-2 border-accent-ocre bg-bg-card flex items-center justify-center overflow-hidden">
                {profile.photo_url ? (
                  <img src={profile.photo_url} alt={profile.name} className="w-full h-full object-cover" loading="eager" fetchPriority="high" width={192} height={192} />
                ) : (
                  <span className="font-space text-5xl font-bold text-text-muted">AB</span>
                )}
              </div>
            )}
          </div>
          
          {/* Bio Column */}
          <div className="md:col-span-8 flex flex-col space-y-6">
            {loading || !profile ? (
              <div className="space-y-4 w-full">
                 <div className="h-4 bg-bg-card animate-pulse rounded w-full"></div>
                 <div className="h-4 bg-bg-card animate-pulse rounded w-11/12"></div>
                 <div className="h-4 bg-bg-card animate-pulse rounded w-full"></div>
                 <div className="h-4 bg-bg-card animate-pulse rounded w-4/5"></div>
              </div>
            ) : (
              <>
                <p className="font-inter text-lg text-text-muted leading-relaxed">
                  {t(profile, 'bio')}
                </p>
                
                <div className="flex flex-wrap items-center gap-x-8 gap-y-4 py-2">
                  <div className="flex flex-col">
                    <span className="font-mono text-2xl font-bold text-accent-cyan">{years}+</span>
                    <span className="font-mono text-xs text-text-muted uppercase tracking-wider">{tr('about.years')}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-mono text-2xl font-bold text-accent-cyan">{deployed}+</span>
                    <span className="font-mono text-xs text-text-muted uppercase tracking-wider">{tr('about.deployed')}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-6 pt-6 border-t border-white/5">
                  <div className="flex items-center text-text-muted font-inter text-sm">
                    <MapPin size={16} className="mr-2" />
                    {profile.location}
                  </div>
                  {profile.linkedin_url && (
                    <a href={profile.linkedin_url} target="_blank" rel="noreferrer" className="flex items-center text-accent-cyan hover:text-accent-cyan/80 font-inter text-sm transition-colors">
                      <Linkedin size={16} className="mr-2" />
                      Profil LinkedIn
                    </a>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
