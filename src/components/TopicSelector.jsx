import { Dices, ListChecks, Play } from 'lucide-react';

export function TopicSelector({
  topics,
  selectedTopicIds,
  onToggleTopic,
  onRandomTopic,
  onStart,
}) {
  return (
    <section className="topic-section" aria-labelledby="topic-select-heading">
      <div className="topic-header">
        <ListChecks className="topic-header-icon" size={20} strokeWidth={2.2} />
        <h2 id="topic-select-heading" className="topic-header-title">
          Topic Select
        </h2>
      </div>

      <div className="topic-list" role="group" aria-label="Conversation topics">
        {topics.map((topic) => {
          const isChecked = selectedTopicIds.includes(topic.id);

          return (
            <label
              key={topic.id}
              className={`topic-item ${isChecked ? 'is-selected' : ''}`}
            >
              <input
                type="checkbox"
                className="topic-checkbox-native"
                checked={isChecked}
                onChange={() => onToggleTopic(topic.id)}
              />
              <span className="topic-item-text">{topic.label}</span>
              <span className="topic-checkbox-visual" aria-hidden="true">
                {isChecked && <span className="topic-checkbox-dot" />}
              </span>
            </label>
          );
        })}
      </div>

      <div className="topic-actions">
        <button
          type="button"
          className="btn-secondary"
          onClick={onRandomTopic}
        >
          <Dices size={20} strokeWidth={2} />
          <span>Random</span>
        </button>

        <button
          type="button"
          className="btn-primary"
          onClick={onStart}
          disabled={selectedTopicIds.length === 0}
        >
          <span>Start</span>
          <Play size={16} fill="currentColor" strokeWidth={2} />
        </button>
      </div>
    </section>
  );
}
