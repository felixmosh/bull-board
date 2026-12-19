import cn from 'clsx';
import { FormEvent, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useHistory } from 'react-router-dom';
import { useOpenJob } from '../../hooks/useJobSearch';
import { useSelectedStatuses } from '../../hooks/useSelectedStatuses';
import { jobIdFrom } from '../../utils/filterJobs';
import { JobSearchParams, links } from '../../utils/links';
import { SelectField } from '../Form/SelectField/SelectField';
import { CloseIcon } from '../Icons/Close';
import { SearchIcon } from '../Icons/Search';
import s from './JobSearch.module.css';

const THIS_PAGE = ':page';

interface JobSearchProps {
  queueName: string;
  fields: string[];
  active: JobSearchParams | null;
  pageFilter: string | null;
  onPageFilterChange: (pageFilter: string | null) => void;
}

function isTypingTarget(target: EventTarget | null) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
  );
}

export const JobSearch = ({
  queueName,
  fields,
  active,
  pageFilter,
  onPageFilterChange,
}: JobSearchProps) => {
  const { t } = useTranslation();
  const history = useHistory();
  const selectedStatuses = useSelectedStatuses();
  const openJob = useOpenJob(queueName);
  const inputRef = useRef<HTMLInputElement>(null);
  const [field, setField] = useState(active?.field ?? fields[0] ?? '');
  const [searchValue, setSearchValue] = useState(active?.value ?? '');
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    setField(active?.field ?? fields[0] ?? '');
    setSearchValue(active?.value ?? '');
    if (active) onPageFilterChange(null);
  }, [active?.field, active?.value, fields[0]]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === '/' && !event.metaKey && !event.ctrlKey && !isTypingTarget(event.target)) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const onThisPage = !active && (fields.length === 0 || pageFilter !== null);
  const value = onThisPage ? (pageFilter ?? '') : searchValue;
  const setValue = onThisPage ? onPageFilterChange : setSearchValue;

  const go = (search: JobSearchParams | null) =>
    history.push(links.queuePage(queueName, selectedStatuses, search));

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = value.trim();
    if (onThisPage) {
      if (trimmed) openJob(jobIdFrom(trimmed));
      return;
    }
    go(trimmed ? { field, value: trimmed } : null);
  };

  const changeField = (next: string) => {
    if (next === THIS_PAGE) {
      onPageFilterChange(value);
      if (active) go(null);
      return;
    }
    setField(next);
    setSearchValue(value);
    onPageFilterChange(null);
  };

  const clear = () => {
    setValue('');
    if (active) {
      go(null);
    }
    inputRef.current?.focus();
  };

  return (
    <form
      role="search"
      className={cn(s.control, { [s.active]: !!active })}
      onSubmit={submit}
      aria-label={t('QUEUE.SEARCH.LABEL')}
    >
      {fields.length > 0 ? (
        <SelectField
          className={s.fieldSelect}
          aria-label={t('QUEUE.SEARCH.FIELD')}
          options={[
            ...fields.map((name) => ({ text: name, value: name })),
            { text: t('QUEUE.SEARCH.PAGE.FIELD'), value: THIS_PAGE },
          ]}
          value={onThisPage ? THIS_PAGE : field}
          onChange={changeField}
          finalFocus={inputRef}
        />
      ) : (
        <span className={s.fieldLabel} title={t('QUEUE.SEARCH.FIELD')}>
          {active ? active.field : t('QUEUE.SEARCH.PAGE.FIELD')}
        </span>
      )}
      {/* Base UI's Select adds a hidden text input, and a form with two text inputs needs a submit button for Enter to submit. */}
      <button type="submit" className="sr-only" tabIndex={-1}>
        {t('QUEUE.SEARCH.LABEL')}
      </button>
      <label className={s.inputWrapper}>
        <SearchIcon />
        <input
          ref={inputRef}
          className={s.input}
          type="search"
          enterKeyHint="search"
          value={value}
          placeholder={
            onThisPage
              ? t('QUEUE.SEARCH.PAGE.PLACEHOLDER')
              : t('QUEUE.SEARCH.PLACEHOLDER', { field })
          }
          aria-label={
            onThisPage ? t('QUEUE.SEARCH.PAGE.PLACEHOLDER') : t('QUEUE.SEARCH.VALUE', { field })
          }
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={({ currentTarget }) => setValue(currentTarget.value)}
          onKeyDown={(event) => {
            if (event.key === 'Escape' && (value || active)) {
              event.preventDefault();
              clear();
            }
          }}
        />
      </label>
      {value || active ? (
        <button
          type="button"
          className={s.clear}
          onClick={clear}
          aria-label={t('QUEUE.SEARCH.CLEAR')}
          title={t('QUEUE.SEARCH.CLEAR')}
        >
          <CloseIcon />
        </button>
      ) : (
        !focused && (
          <kbd className={s.shortcut} aria-hidden="true">
            /
          </kbd>
        )
      )}
    </form>
  );
};
