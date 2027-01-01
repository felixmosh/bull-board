import type { AppQueue } from '@bull-board/api/typings/app';
import cn from 'clsx';
import React, { PropsWithChildren, ReactNode, Suspense, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useQueueConcurrency } from '../../hooks/useQueueConcurrency';
import { useQueueDefaultJobOptions } from '../../hooks/useQueueDefaultJobOptions';
import { useQueueRateLimit } from '../../hooks/useQueueRateLimit';
import { useQueueWorkers } from '../../hooks/useQueueWorkers';
import { Button } from '../Button/Button';
import { CollapsibleSection } from '../CollapsibleSection/CollapsibleSection';
import { UpdateIcon } from '../Icons/UpdateIcon';
import { Modal } from '../Modal/Modal';
import { WorkersList } from '../WorkersList/WorkersList';
import s from './QueueInfoModal.module.css';

const ConcurrencyModalLazy = React.lazy(() =>
  import('../ConcurrencyModal/ConcurrencyModal').then(({ ConcurrencyModal }) => ({
    default: ConcurrencyModal,
  }))
);

const RateLimitModalLazy = React.lazy(() =>
  import('../RateLimitModal/RateLimitModal').then(({ RateLimitModal }) => ({
    default: RateLimitModal,
  }))
);

export interface QueueInfoModalProps {
  open: boolean;
  queue: AppQueue;
  onClose(): void;
  /** Which section starts expanded, so a caller can open the panel on the part it is about. */
  initialSection?: InfoSection;
}

const Row = ({
  label,
  action,
  children,
}: PropsWithChildren<{ label: string; action?: ReactNode }>) => (
  <div className={s.row}>
    <dt className={s.label}>{label}</dt>
    <dd className={cn(s.value, !!action && s.valueWithAction)}>
      {children}
      {action}
    </dd>
  </div>
);

const EditButton = React.forwardRef<HTMLElement, { label: string; onClick(): void }>(
  ({ label, onClick }, ref) => (
    <Button ref={ref} className={s.editButton} onClick={onClick} title={label} aria-label={label}>
      <UpdateIcon />
    </Button>
  )
);

function toStartCase(key: string): string {
  return key
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function formatOptionValue(value: unknown): string {
  if (value === null || value === undefined) return '—';
  if (typeof value === 'boolean') return value ? 'true' : 'false';
  if (typeof value === 'object') {
    const obj = value as Record<string, unknown>;
    if ('type' in obj || 'delay' in obj) {
      const parts: string[] = [];
      if (obj.type) parts.push(String(obj.type));
      if (obj.delay != null) parts.push(`${obj.delay}ms`);
      if (parts.length) return parts.join(' · ');
    }
    return JSON.stringify(obj);
  }
  return String(value);
}

export type InfoSection = 'overview' | 'workers' | 'defaults' | 'description';

export const QueueInfoModal = (props: QueueInfoModalProps) => (
  <QueueInfoPanel key={props.queue.name} {...props} />
);

const QueueInfoPanel = ({
  open,
  queue,
  onClose,
  initialSection = 'overview',
}: QueueInfoModalProps) => {
  const { t } = useTranslation();
  const [openSection, setOpenSection] = useState<InfoSection | ''>(initialSection);
  const [editing, setEditing] = useState<'concurrency' | 'rateLimit' | ''>('');
  const concurrencyRef = useRef<HTMLElement>(null);
  const rateLimitRef = useRef<HTMLElement>(null);
  const toggleSection = (section: InfoSection) =>
    setOpenSection((current) => (current === section ? '' : section));
  const canEdit = !queue.readOnlyMode;

  const { globalConcurrency } = useQueueConcurrency(
    queue.name,
    open && queue.type === 'bullmq' && 'info'
  );

  const totalJobs = queue.statuses.reduce((sum, status) => sum + (queue.counts[status] || 0), 0);
  const { defaultJobOptions } = useQueueDefaultJobOptions(queue.name, open);
  const optionEntries = Object.entries(defaultJobOptions || {});
  // Asked for once, when the panel opens. `null` means the queue cannot report workers at all,
  // so the panel says nothing about them.
  const { workers } = useQueueWorkers(queue.name, open);
  const { rateLimit } = useQueueRateLimit(queue.name, open && queue.supportsGlobalRateLimit);
  const workersIdle = workers?.length === 0 && !queue.isPaused;

  return (
    <Modal width="medium" open={open} onClose={onClose} title={t('QUEUE.INFO.TITLE')}>
      <div className={s.queueName} title={queue.name}>
        {queue.displayName || queue.name}
      </div>

      <CollapsibleSection
        title={t('QUEUE.INFO.OVERVIEW')}
        open={openSection === 'overview'}
        onToggle={() => toggleSection('overview')}
      >
        <dl className={s.grid}>
          <Row label={t('QUEUE.INFO.NAME')}>
            <span className={s.mono}>{queue.name}</span>
          </Row>
          {queue.displayName && queue.displayName !== queue.name && (
            <Row label={t('QUEUE.INFO.DISPLAY_NAME')}>{queue.displayName}</Row>
          )}
          <Row label={t('QUEUE.INFO.TYPE')}>
            <span className={s.badge}>{queue.type === 'bullmq' ? 'BullMQ' : 'Bull'}</span>
          </Row>
          <Row label={t('QUEUE.INFO.STATE')}>
            <span className={cn(s.badge, queue.isPaused ? s.badgePaused : s.badgeRunning)}>
              {queue.isPaused ? t('QUEUE.INFO.PAUSED') : t('QUEUE.INFO.RUNNING')}
            </span>
          </Row>
          <Row
            label={t('QUEUE.INFO.GLOBAL_CONCURRENCY')}
            action={
              canEdit &&
              globalConcurrency !== undefined && (
                <EditButton
                  ref={concurrencyRef}
                  label={t('QUEUE.ACTIONS.SET_CONCURRENCY')}
                  onClick={() => setEditing('concurrency')}
                />
              )
            }
          >
            {globalConcurrency === undefined && queue.type === 'bullmq' ? (
              <span className={s.muted}>—</span>
            ) : globalConcurrency != null ? (
              <span className={s.mono}>{globalConcurrency}</span>
            ) : (
              <span className={s.muted}>{t('QUEUE.INFO.NOT_SET')}</span>
            )}
          </Row>
          {queue.supportsGlobalRateLimit && (
            <Row
              label={t('QUEUE.INFO.RATE_LIMIT')}
              action={
                canEdit && (
                  <EditButton
                    ref={rateLimitRef}
                    label={t('QUEUE.ACTIONS.SET_RATE_LIMIT')}
                    onClick={() => setEditing('rateLimit')}
                  />
                )
              }
            >
              {rateLimit ? (
                <span className={s.mono}>
                  {t('RATE_LIMIT.VALUE', { max: rateLimit.max, duration: rateLimit.duration })}
                </span>
              ) : (
                <span className={s.muted}>{t('QUEUE.INFO.NOT_SET')}</span>
              )}
            </Row>
          )}
          {!!workers && (
            <Row label={t('QUEUE.INFO.WORKERS')}>
              <span className={cn(s.mono, workersIdle && s.warn)}>
                {workers.length === 0 ? t('QUEUE.WORKERS.NONE') : workers.length}
              </span>
            </Row>
          )}
          <Row label={t('QUEUE.INFO.READ_ONLY')}>
            {queue.readOnlyMode ? t('QUEUE.INFO.YES') : t('QUEUE.INFO.NO')}
          </Row>
          <Row label={t('QUEUE.INFO.RETRIES')}>
            {queue.allowRetries ? t('QUEUE.INFO.YES') : t('QUEUE.INFO.NO')}
          </Row>
          <Row label={t('QUEUE.INFO.DELIMITER')}>
            {queue.delimiter ? (
              <span className={s.mono}>{queue.delimiter}</span>
            ) : (
              <span className={s.muted}>—</span>
            )}
          </Row>
          <Row label={t('QUEUE.INFO.TOTAL_JOBS')}>
            <span className={s.mono}>{totalJobs}</span>
          </Row>
        </dl>
      </CollapsibleSection>

      {!!workers && (
        <CollapsibleSection
          title={t('QUEUE.WORKERS.TITLE')}
          open={openSection === 'workers'}
          onToggle={() => toggleSection('workers')}
        >
          <WorkersList workers={workers} isPaused={queue.isPaused} />
        </CollapsibleSection>
      )}

      {optionEntries.length > 0 && (
        <CollapsibleSection
          title={t('QUEUE.INFO.DEFAULTS')}
          open={openSection === 'defaults'}
          onToggle={() => toggleSection('defaults')}
        >
          <dl className={s.grid}>
            {optionEntries.map(([key, value]) => (
              <Row key={key} label={toStartCase(key)}>
                <span className={s.mono}>{formatOptionValue(value)}</span>
              </Row>
            ))}
          </dl>
        </CollapsibleSection>
      )}

      {!!queue.description && (
        <CollapsibleSection
          title={t('QUEUE.INFO.DESCRIPTION')}
          open={openSection === 'description'}
          onToggle={() => toggleSection('description')}
        >
          <p className={s.description}>{queue.description}</p>
        </CollapsibleSection>
      )}

      <Suspense fallback={null}>
        {editing === 'concurrency' && (
          <ConcurrencyModalLazy
            open
            queue={queue}
            initialConcurrency={globalConcurrency}
            finalFocus={concurrencyRef}
            onClose={() => setEditing('')}
          />
        )}
        {editing === 'rateLimit' && (
          <RateLimitModalLazy
            open
            queue={queue}
            finalFocus={rateLimitRef}
            onClose={() => setEditing('')}
          />
        )}
      </Suspense>
    </Modal>
  );
};
