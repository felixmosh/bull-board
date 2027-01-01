import type { AppQueue } from '@bull-board/api/typings/app';
import { FormEvent, RefObject, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useQueueActions } from '../../hooks/useQueueActions';
import { useQueueConcurrency } from '../../hooks/useQueueConcurrency';
import { Button } from '../Button/Button';
import { InputField } from '../Form/InputField/InputField';
import { Modal } from '../Modal/Modal';

export interface ConcurrencyModalProps {
  open: boolean;
  queue: AppQueue;
  initialConcurrency?: number | null;
  finalFocus?: RefObject<HTMLElement | null>;
  onClose(): void;
}

export const ConcurrencyModal = (props: ConcurrencyModalProps) => (
  <ConcurrencyEditor key={props.queue.name} {...props} />
);

const ConcurrencyEditor = ({
  open,
  onClose,
  queue,
  finalFocus,
  initialConcurrency,
}: ConcurrencyModalProps) => {
  const actions = useQueueActions();
  const { t } = useTranslation();
  const { globalConcurrency, loading } = useQueueConcurrency(
    queue.name,
    open && initialConcurrency === undefined && 'edit'
  );
  const current = initialConcurrency === undefined ? globalConcurrency : initialConcurrency;
  const [draft, setDraft] = useState<string>();
  const value = draft ?? String(current ?? '');

  const handleSubmit = async (evt: FormEvent) => {
    evt.preventDefault();
    if (current === undefined) return;
    const concurrency = value === '' ? 0 : parseInt(value, 10);
    if (isNaN(concurrency) || concurrency < 0) return;
    await actions.setGlobalConcurrency(queue.name, concurrency)();
    onClose();
  };

  return (
    <Modal
      width="small"
      open={open}
      onClose={onClose}
      title={t('CONCURRENCY.TITLE')}
      finalFocus={finalFocus}
      actionButton={
        <Button
          type="submit"
          theme="primary"
          form="concurrency-form"
          disabled={current === undefined}
        >
          {t('CONCURRENCY.SAVE')}
        </Button>
      }
    >
      <form id="concurrency-form" onSubmit={handleSubmit}>
        <p>{t('CONCURRENCY.DESCRIPTION')}</p>
        {current === undefined ? (
          <p>{t(loading ? 'LOADING' : 'ERRORS.INTERNAL_SERVER_ERROR')}</p>
        ) : (
          <InputField
            label={t('CONCURRENCY.CONCURRENCY')}
            id="concurrency"
            name="concurrency"
            type="number"
            min={0}
            value={value}
            onChange={(e) => setDraft((e.target as HTMLInputElement).value)}
          />
        )}
      </form>
    </Modal>
  );
};
