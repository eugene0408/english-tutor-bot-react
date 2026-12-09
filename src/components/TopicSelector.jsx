import { Dices, ListChecks, Play } from 'lucide-react';
import { BOT_ACTIONS } from '../constants/appConstants';

export function TopicSelector({
  topics,
  selectedTopicId,
  onSelectTopic,
  onRandomTopic,
  onStart,
  isLoadingTopics = false,
  topicsError = null,
  pendingAction = null,
}) {
  const isActionPending = pendingAction !== null;

  return (
    <section className="topic-section" aria-labelledby="topic-select-heading">
      <div className="topic-header">
        <ListChecks className="topic-header-icon" size={20} strokeWidth={2.2} />
        <h2 id="topic-select-heading" className="topic-header-title">
          Topic Select
        </h2>
      </div>

      <div
        className="topic-list"
        role="radiogroup"
        aria-label="Conversation topics"
      >
        {isLoadingTopics ? (
          <div className="topic-state-message">Loading topics...</div>
        ) : topicsError ? (
          <div className="topic-state-message topic-state-message--error">
            {topicsError}
          </div>
        ) : topics.length === 0 ? (
          <div className="topic-state-message">No topics available.</div>
        ) : (
          topics.map((topic) => {
            const isSelected = selectedTopicId === topic.id;

            return (
              <label
                key={topic.id}
                className={`topic-item ${isSelected ? 'is-selected' : ''}`}
              >
                <input
                  type="radio"
                  name="conversation-topic"
                  className="topic-checkbox-native"
                  checked={isSelected}
                  disabled={isActionPending}
                  onChange={() => onSelectTopic(topic.id)}
                />
                <span className="topic-item-text">{topic.label}</span>
                <span className="topic-checkbox-visual" aria-hidden="true">
                  {isSelected && <span className="topic-checkbox-dot" />}
                </span>
              </label>
            );
          })
        )}
      </div>

      <div className="topic-actions">
        <button
          type="button"
          className="btn-secondary"
          onClick={onRandomTopic}
          disabled={isActionPending}
        >
          <Dices size={20} strokeWidth={2} />
          <span>
            {pendingAction === BOT_ACTIONS.ASK_ME ? 'Asking...' : 'Random'}
          </span>
        </button>

        <button
          type="button"
          className="btn-primary"
          onClick={onStart}
          disabled={isActionPending || isLoadingTopics || !selectedTopicId}
        >
          <span>
            {pendingAction === BOT_ACTIONS.START_TOPIC ? 'Starting...' : 'Start'}
          </span>
          <Play size={16} fill="currentColor" strokeWidth={2} />
        </button>
      </div>
    </section>
  );
}
