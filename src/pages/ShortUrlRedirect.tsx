import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../services/supabase.service'
import { WifiOff, Link2Off } from 'lucide-react'
import { useTranslation } from '../hooks/useTranslation'

import { CV_CONFIG, CVType } from '../config/cv.config'

type State = 'loading' | 'offline' | 'not_found' | 'error'

const ShortUrlRedirect = () => {
  const { slug } = useParams<{ slug: string }>()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const [state, setState] = useState<State>('loading')

  useEffect(() => {
    const redirect = async () => {
      if (!slug) { navigate('/'); return }

      // Détecter si hors ligne avant la requête
      if (!navigator.onLine) {
        setState('offline')
        return
      }

      try {
        // Logique spéciale pour les CV
        const cvSlugMap: Record<string, CVType> = {
          'cv-fullstack-fr': 'fullstack_fr',
          'cv-fullstack-en': 'fullstack_en',
          'cv-ai-fr': 'ai_fr',
          'cv-ai-en': 'ai_en',
          'cv': 'fullstack_fr',
          // Rétrocompatibilité avec les anciens liens
          'cv-fullstack': 'fullstack_fr',
          'cv-ai': 'ai_fr'
        };

        if (slug in cvSlugMap) {
          const cvType = cvSlugMap[slug];
          const filename = CV_CONFIG[cvType].filename;
          
          const { data: signedData, error: signedError } = await supabase
            .storage
            .from('cv')
            .createSignedUrl(filename, 3600);

          if (!signedError && signedData) {
            // Incrémenter clics si le lien existe en base
            supabase.rpc('increment_short_url_clicks', { p_slug: slug }).then(() => {});
            window.location.href = signedData.signedUrl;
            return;
          }
        }

        const { data, error } = await supabase
          .from('short_urls')
          .select('target_url, slug')
          .eq('slug', slug)
          .eq('active', true)
          .single()

        if (error || !data || !data.target_url) {
          setState('not_found')
          return
        }

        // Incrémenter clics (fire and forget) ; le builder Supabase n'envoie la requête que sur .then()
        supabase.rpc('increment_short_url_clicks',
          { p_slug: slug }).then(() => {})

        // Redirection
        if (data.target_url.startsWith('http')) {
          window.location.href = data.target_url
        } else {
          navigate(data.target_url)
        }

      } catch {
        setState(
          navigator.onLine ? 'error' : 'offline'
        )
      }
    }

    redirect()
  }, [slug])

  // État chargement
  if (state === 'loading') {
    return (
      <div className="min-h-screen
        bg-[#0B0F14] flex flex-col
        items-center justify-center gap-4">
        <div className="w-8 h-8 border-2
          border-[#E08A3E] border-t-transparent
          rounded-full animate-spin" />
        <p className="text-[#8B94A3]
          font-[JetBrains_Mono] text-sm">
          {t('short_url.redirecting')}
        </p>
      </div>
    )
  }

  // État hors ligne
  if (state === 'offline') {
    return (
      <div className="min-h-screen bg-[#0B0F14]
        flex flex-col items-center
        justify-center gap-6 px-4 text-center">
        <div className="w-16 h-16 rounded-2xl
          bg-[#8B94A3]/20 border border-[#8B94A3]/30
          flex items-center justify-center">
          <WifiOff size={28}
            className="text-[#8B94A3]" />
        </div>
        <div className="space-y-2">
          <p className="text-[#EDEFF2]
            font-[Space_Grotesk] text-xl
            font-semibold">
            {t('short_url.offline_title')}
          </p>
          <p className="text-[#8B94A3]
            font-[Inter] text-sm max-w-[260px]">
            {t('short_url.offline_desc')}
          </p>
        </div>
        <div className="flex flex-col
          sm:flex-row gap-3">
          <button
            onClick={() => window.location.reload()}
            className="px-5 py-2.5
              bg-[#E08A3E] text-white
              rounded-lg font-[Inter] text-sm
              hover:opacity-90 transition-opacity"
          >
            {t('short_url.retry')}
          </button>
          <a href="/"
            className="px-5 py-2.5
              border border-[#8B94A3]/30
              text-[#8B94A3] rounded-lg
              font-[Inter] text-sm
              hover:text-[#EDEFF2]
              hover:border-[#8B94A3]
              transition-colors text-center">
            {t('not_found.cta')}
          </a>
        </div>
        <p className="font-[JetBrains_Mono]
          text-[#2DD4BF] text-xs opacity-70">
          assamibaga.com/s/{slug}
        </p>
      </div>
    )
  }

  // État lien introuvable ou erreur
  return (
    <div className="min-h-screen bg-[#0B0F14]
      flex flex-col items-center
      justify-center gap-6 px-4 text-center">
      <div className="w-16 h-16 rounded-2xl
        bg-[#E08A3E]/20 border border-[#E08A3E]/30
        flex items-center justify-center">
        <Link2Off size={28}
          className="text-[#E08A3E]" />
      </div>
      <div className="space-y-2">
        <p className="text-[#EDEFF2]
          font-[Space_Grotesk] text-xl
          font-semibold">
          {t('short_url.not_found_title')}
        </p>
        <p className="text-[#8B94A3]
          font-[Inter] text-sm max-w-[260px]">
          {t('short_url.not_found_desc')}
        </p>
        <p className="text-[#8B94A3]/60
          font-[JetBrains_Mono] text-xs">
          assamibaga.com/s/{slug}
        </p>
      </div>
      <a href="/"
        className="px-6 py-3 bg-[#E08A3E]
          text-white rounded-lg font-[Inter]
          text-sm hover:opacity-90
          transition-opacity">
        {t('not_found.cta')}
      </a>
    </div>
  )
}

export default ShortUrlRedirect
