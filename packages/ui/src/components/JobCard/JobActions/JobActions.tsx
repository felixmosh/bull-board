import { STATUSES } from '@bull-board/api/constants/statuses';
import type { JobState, Status } from '@bull-board/api/typings/app';
import { useTranslation } from 'react-i18next';
import { dynamicTranslationKey } from '../../../utils/dynamicTranslationKey';
import { Button } from '../../Button/Button';
import { ClockIcon } from '../../Icons/Clock';
import { DuplicateIcon } from '../../Icons/Duplicate';
import { PriorityIcon } from '../../Icons/Priority';
import { PromoteIcon } from '../../Icons/Promote';
import { RemoveChildrenIcon } from '../../Icons/RemoveChildren';
import { RetryIcon } from '../../Icons/Retry';
import { TrashIcon } from '../../Icons/Trash';
import { UpdateIcon } from '../../Icons/UpdateIcon';
import { Tooltip } from '../../Tooltip/Tooltip';
import s from './JobActions.module.css';

interface JobActionsProps {
  status: Status;
  state?: JobState;
  allowRetries: boolean;
  actions: {
    promoteJob: () => Promise<void>;
    retryJob: () => Promise<void>;
    cleanJob: () => Promise<void>;
    updateJobData: () => void;
    duplicateJob: () => void;
    rescheduleJob: () => void;
    reprioritiseJob: () => void;
    removeUnprocessedChildren: () => Promise<void>;
  };
}

interface ButtonType {
  titleKey: string;
  Icon: React.ElementType;
  actionKey:
    | 'promoteJob'
    | 'cleanJob'
    | 'retryJob'
    | 'updateJobData'
    | 'duplicateJob'
    | 'rescheduleJob'
    | 'reprioritiseJob'
    | 'removeUnprocessedChildren';
}

const buttonTypes: Record<string, ButtonType> = {
  updateData: { titleKey: 'UPDATE_DATA', Icon: UpdateIcon, actionKey: 'updateJobData' },
  promote: { titleKey: 'PROMOTE', Icon: PromoteIcon, actionKey: 'promoteJob' },
  clean: { titleKey: 'CLEAN', Icon: TrashIcon, actionKey: 'cleanJob' },
  retry: { titleKey: 'RETRY', Icon: RetryIcon, actionKey: 'retryJob' },
  duplicate: { titleKey: 'DUPLICATE', Icon: DuplicateIcon, actionKey: 'duplicateJob' },
  reschedule: { titleKey: 'RESCHEDULE', Icon: ClockIcon, actionKey: 'rescheduleJob' },
  reprioritise: { titleKey: 'REPRIORITISE', Icon: PriorityIcon, actionKey: 'reprioritiseJob' },
  removeChildren: {
    titleKey: 'REMOVE_UNPROCESSED_CHILDREN',
    Icon: RemoveChildrenIcon,
    actionKey: 'removeUnprocessedChildren',
  },
} as const;

const statusToButtonsMap: Record<string, ButtonType[]> = {
  [STATUSES.failed]: [
    buttonTypes.retry,
    buttonTypes.duplicate,
    buttonTypes.updateData,
    buttonTypes.clean,
  ],
  [STATUSES.delayed]: [
    buttonTypes.promote,
    buttonTypes.reschedule,
    buttonTypes.duplicate,
    buttonTypes.updateData,
    buttonTypes.clean,
  ],
  [STATUSES.completed]: [buttonTypes.duplicate, buttonTypes.retry, buttonTypes.clean],
  [STATUSES.waiting]: [buttonTypes.duplicate, buttonTypes.updateData, buttonTypes.clean],
  [STATUSES.waitingChildren]: [
    buttonTypes.removeChildren,
    buttonTypes.duplicate,
    buttonTypes.updateData,
    buttonTypes.clean,
  ],
  [STATUSES.prioritized]: [
    buttonTypes.reprioritise,
    buttonTypes.duplicate,
    buttonTypes.updateData,
    buttonTypes.clean,
  ],
  [STATUSES.paused]: [buttonTypes.duplicate, buttonTypes.updateData, buttonTypes.clean],
} as const;

export const JobActions = ({ actions, status, state, allowRetries }: JobActionsProps) => {
  let buttons =
    state === 'stuck' || state === 'unknown' ? [buttonTypes.clean] : statusToButtonsMap[status];
  const { t } = useTranslation();
  if (!buttons) {
    return null;
  }

  if (!allowRetries) {
    buttons = buttons.filter((btn) => btn.actionKey !== 'retryJob');
  }

  return (
    <ul className={s.jobActions}>
      {buttons.map((type) => (
        <li key={type.titleKey}>
          <Tooltip title={t(dynamicTranslationKey(`JOB.ACTIONS.${type.titleKey}`))}>
            <Button
              onClick={actions[type.actionKey]}
              className={s.button}
              aria-label={t(dynamicTranslationKey(`JOB.ACTIONS.${type.titleKey}`))}
            >
              <type.Icon />
            </Button>
          </Tooltip>
        </li>
      ))}
    </ul>
  );
};
