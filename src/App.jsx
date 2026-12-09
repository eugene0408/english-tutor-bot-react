import { useCallback, useEffect, useRef, useState } from 'react';
import { initData, themeParams, useSignal } from '@tma.js/sdk-react';
import { ActionButtons } from './components/ActionButtons';
import { LevelSelector } from './components/LevelSelector';
import { TopicSelector } from './components/TopicSelector';
import { UserProfileHeader } from './components/UserProfileHeader';
import {
  BOT_ACTIONS,
  DEFAULT_LEVEL,
  ENGLISH_LEVELS,
} from './constants/appConstants';
import {
  loadTopics,
  loadUserSettings,
  sendActionToBot,
  updateUserSettings,
} from './services/api';
import {
  closeMiniApp,
  getTelegramUser,
  getUserDisplayName,
  triggerHapticImpact,
  triggerHapticSelection,
} from './utils/telegram';
import './App.css';

function App() {
  const sdkUser = useSignal(initData.user);
  const user = getTelegramUser(sdkUser);
  const isDarkTheme = useSignal(themeParams.isDark);

  const userId = user?.id;
  const userName = getUserDisplayName(user);

  const [level, setLevel] = useState(DEFAULT_LEVEL);
  const [isLoadingSettings, setIsLoadingSettings] = useState(false);
  const [isSavingLevel, setIsSavingLevel] = useState(false);

  const [topics, setTopics] = useState([]);
  const [isLoadingTopics, setIsLoadingTopics] = useState(true);
  const [topicsError, setTopicsError] = useState(null);
  const [selectedTopicId, setSelectedTopicId] = useState(null);
  const hasManualTopicSelectionRef = useRef(false);

  const [pendingAction, setPendingAction] = useState(null);

  useEffect(() => {
    let isMounted = true;
    setIsLoadingTopics(true);
    setTopicsError(null);

    loadTopics()
      .then((loadedTopics) => {
        if (!isMounted) {
          return;
        }
        setTopics(loadedTopics);
        setSelectedTopicId((prev) => {
          if (prev && loadedTopics.some((topic) => topic.id === prev)) {
            return prev;
          }
          return loadedTopics[0]?.id ?? null;
        });
      })
      .catch(() => {
        if (isMounted) {
          setTopicsError('Failed to load topics from server.');
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoadingTopics(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (!userId) {
      return undefined;
    }

    let isMounted = true;
    setIsLoadingSettings(true);

    loadUserSettings(userId)
      .then((settings) => {
        if (!isMounted) {
          return;
        }

        const normalizedLevel = settings?.level
          ? String(settings.level).trim().toUpperCase()
          : null;

        if (normalizedLevel && ENGLISH_LEVELS.includes(normalizedLevel)) {
          setLevel(normalizedLevel);
        }

        if (settings?.topic_id && !hasManualTopicSelectionRef.current) {
          setSelectedTopicId(settings.topic_id);
        }
      })
      .catch(() => {
        // Keep default level if settings are not yet initialized on backend
      })
      .finally(() => {
        if (isMounted) {
          setIsLoadingSettings(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [userId]);

  const handleLevelChange = useCallback(
    async (nextLevel) => {
      const previousLevel = level;
      triggerHapticSelection();
      setLevel(nextLevel);

      if (!userId) {
        return;
      }

      setIsSavingLevel(true);

      try {
        const saved = await updateUserSettings({
          userId,
          level: nextLevel,
        });
        if (!saved) {
          setLevel(previousLevel);
        }
      } finally {
        setIsSavingLevel(false);
      }
    },
    [level, userId]
  );

  const handleSelectTopic = useCallback((topicId) => {
    hasManualTopicSelectionRef.current = true;
    triggerHapticSelection();
    setSelectedTopicId(topicId);
  }, []);

  const handleRandomTopic = useCallback(async () => {
    triggerHapticImpact('medium');
    setPendingAction(BOT_ACTIONS.ASK_ME);

    try {
      const ok = await sendActionToBot(userId, BOT_ACTIONS.ASK_ME);
      if (ok) {
        closeMiniApp();
      }
    } finally {
      setPendingAction(null);
    }
  }, [userId]);

  const handleStartTopic = useCallback(async () => {
    if (!selectedTopicId) {
      return;
    }

    triggerHapticImpact('medium');
    setPendingAction(BOT_ACTIONS.START_TOPIC);

    try {
      const ok = await sendActionToBot(
        userId,
        BOT_ACTIONS.START_TOPIC,
        selectedTopicId
      );
      if (ok) {
        closeMiniApp();
      }
    } finally {
      setPendingAction(null);
    }
  }, [selectedTopicId, userId]);

  const handleBotAction = useCallback(
    async (actionName) => {
      triggerHapticImpact('medium');
      setPendingAction(actionName);

      try {
        const ok = await sendActionToBot(userId, actionName);
        if (ok) {
          closeMiniApp();
        }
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
          disabled={isLoadingSettings || isSavingLevel}
        />

        <TopicSelector
          topics={topics}
          selectedTopicId={selectedTopicId}
          onSelectTopic={handleSelectTopic}
          onRandomTopic={handleRandomTopic}
          onStart={handleStartTopic}
          isLoadingTopics={isLoadingTopics}
          topicsError={topicsError}
          pendingAction={pendingAction}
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
