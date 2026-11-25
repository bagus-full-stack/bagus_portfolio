import React, { Component, ErrorInfo, ReactNode } from 'react';
import { I18nService } from '../services/i18n.service';

const t = (k: string) => I18nService.translate(k);

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(_: Error): State {
    // Update state so the next render will show the fallback UI.
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] p-4">
          <div className="bg-[var(--bg-card)] p-8 rounded-xl shadow-lg text-center max-w-md w-full border border-red-500/20">
            <h1 className="text-2xl font-bold text-red-400 mb-4">{t('errors.boundary_title')}</h1>
            <p className="text-[var(--text-muted)] mb-6">{t('errors.boundary_message')}</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-[#E08A3E] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#c77a35] transition-colors"
            >
              {t('errors.refresh')}
            </button>
          </div>
        </div>
      );
    }

    return (this as any).props.children;
  }
}
