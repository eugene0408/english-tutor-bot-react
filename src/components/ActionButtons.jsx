import { CirclePlay, Globe, MessagesSquare, Undo2 } from 'lucide-react';
import { BOT_ACTIONS } from '../constants/appConstants';

export function ActionButtons({ onAction, onClose, pendingAction }) {
  return (
    <section className="action-buttons" aria-label="Quick actions">
      <button
        type="button"
        className="action-btn action-btn--casual"
        onClick={() => onAction(BOT_ACTIONS.CASUAL)}
        disabled={pendingAction !== null}
      >
        <span className="action-btn-icon-left" aria-hidden="true">
          <MessagesSquare size={22} strokeWidth={2} />
        </span>
        <span className="action-btn-label">
          {pendingAction === BOT_ACTIONS.CASUAL
            ? 'Starting...'
            : 'Casual Conversation'}
        </span>
        <span className="action-btn-icon-right" aria-hidden="true">
          <CirclePlay size={20} strokeWidth={2} />
        </span>
      </button>

      <button
        type="button"
        className="action-btn action-btn--translator"
        onClick={() => onAction(BOT_ACTIONS.TRANSLATOR)}
        disabled={pendingAction !== null}
      >
        <span className="action-btn-icon-left" aria-hidden="true">
          <Globe size={21} strokeWidth={2} />
        </span>
        <span className="action-btn-label">
          {pendingAction === BOT_ACTIONS.TRANSLATOR
            ? 'Opening...'
            : 'Translator'}
        </span>
        <span className="action-btn-icon-right" aria-hidden="true">
          <CirclePlay size={20} strokeWidth={2} />
        </span>
      </button>

      <button
        type="button"
        className="action-btn action-btn--return"
        onClick={onClose}
      >
        <span className="action-btn-icon-left" aria-hidden="true">
          <Undo2 size={21} strokeWidth={2.2} />
        </span>
        <span className="action-btn-label">Return</span>
        <span className="action-btn-icon-right" aria-hidden="true" />
      </button>
    </section>
  );
}
