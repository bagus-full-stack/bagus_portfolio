import React from 'react';

import { I18nService } from '../../services/i18n.service';

const Skeleton = ({ className = '' }: { className?: string }) => (
  <div
    className={`bg-[var(--bg-card)] rounded animate-pulse ${className}`}
    role="status"
    aria-label={I18nService.translate('common.loading')}
  />
)

export default Skeleton;
