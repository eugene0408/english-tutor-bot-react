import { useCallback, useEffect, useState } from 'react';
import { initData, themeParams, useSignal } from '@tma.js/sdk-react';
import { ActionButtons } from './components/ActionButtons';
import { LevelSelector } from './components/LevelSelector';
import { TopicSelector } from './components/TopicSelector';
import { UserProfileHeader } from './components/UserProfileHeader';
import {
  DEFAULT_LEVEL,
  ENGLISH_LEVELS,
  MOCK_TOPICS,
} from './constants/appConstants';
import {
  loadUserSettings,
  sendActionToBot,
  updateUserSettings,
} from './services/api';
import {
  closeMiniApp,
  getUserDisplayName,
  triggerHapticImpact,
  triggerHapticSelection,
} from './utils/telegram';
import './App.css';

function App() {
  const user = useSignal(initData.user);
  const isDarkTheme = useSignal(themeParams.isDark);

  const userId = user?.id;
  const userName = getUserDisplayName(user);

  const [level, setLevel] = useState(DEFAULT_LEVEL);
  const [selectedTopicIds, setSelectedTopicIds] = useState([MOCK_TOPICS[0].id]);
  const [isSavingLevel, setIsSavingLevel] = useState(false);
  const [pendingAction, setPendingAction] = useState(null);

  useEffect(() => {
    if (!userId) {
      return undefined;
    }

    let isMounted = true;

    loadUserSettings(userId)
      .then((settings) => {
        if (
          isMounted &&
          settings?.level &&
          ENGLISH_LEVELS.includes(settings.level)
        ) {
          setLevel(settings.level);
        }
      })
      .catch(() => {
        // Keep default level if settings are not yet initialized on backend
      });

    return () => {
      isMounted = false;
    };
  }, [userId]);

  const handleLevelChange = useCallback(
    async (nextLevel) => {
      triggerHapticSelection();
      setLevel(nextLevel);
      setIsSavingLevel(true);

      try {
        await updateUserSettings({
          userId,
          level: nextLevel,
        });
      } finally {
        setIsSavingLevel(false);
      }
    },
    [userId]
  );

  const handleToggleTopic = useCallback((topicId) => {
    triggerHapticSelection();
    setSelectedTopicIds((prev) =>
      prev.includes(topicId)
        ? prev.filter((id) => id !== topicId)
        : [...prev, topicId]
    );
  }, []);

  const handleRandomTopic = useCallback(() => {
    triggerHapticImpact('light');
    if (MOCK_TOPICS.length === 0) {
      return;
    }

    const candidates =
      selectedTopicIds.length === 1 && MOCK_TOPICS.length > 1
        ? MOCK_TOPICS.filter((topic) => topic.id !== selectedTopicIds[0])
        : MOCK_TOPICS;

    const randomIndex = Math.floor(Math.random() * candidates.length);
    setSelectedTopicIds([candidates[randomIndex].id]);
  }, [selectedTopicIds]);

  const handleStartTopics = useCallback(() => {
    triggerHapticImpact('medium');
  }, []);

  const handleBotAction = useCallback(
    async (actionName) => {
      triggerHapticImpact('medium');
      setPendingAction(actionName);

      try {
        await sendActionToBot(userId, actionName);
      } finally {
        setPendingAction(null);
      }
    },
    [userId]
  );

  const handleClose = useCallback(() => {
    triggerHapticImpact('light');
    closeMiniApp();
  }, []);

  return (
    <div
      className="mini-app-shell"
      data-theme={isDarkTheme ? 'dark' : 'light'}
    >
      <main className="mini-app-container">
        <UserProfileHeader userName={userName} />

        <LevelSelector
          level={level}
          levels={ENGLISH_LEVELS}
          onChange={handleLevelChange}
          disabled={isSavingLevel}
        />

        <TopicSelector
          topics={MOCK_TOPICS}
          selectedTopicIds={selectedTopicIds}
          onToggleTopic={handleToggleTopic}
          onRandomTopic={handleRandomTopic}
          onStart={handleStartTopics}
        />

        <ActionButtons
          onAction={handleBotAction}
          onClose={handleClose}
          pendingAction={pendingAction}
        />
      </main>
    </div>
  );
}

export default App;
