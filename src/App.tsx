import { useEffect, useState } from 'react';
import { useGameStore } from './useGameStore';
import type { Choice, Event } from './types';

function App() {
  const {
    gameStarted,
    isGameOver,
    isVictory,
    day,
    stats,
    partners,
    inventory,
    achievedEndings,
    currentEventId,
    getCurrentEvent,
    getTotalDailyCost,
    getDayDisplay,
    startGame,
    restartGame,
    setCurrentEvent,
    applyChoiceResult,
    addPartner,
    removePartner,
    addItem,
    addEnding,
    addFlag,
    removeFlag,
    advanceDay,
    triggerNearDeath,
    setShelterType,
    tradeSuppliesForAmmo,
    tradeAmmoForSupplies,
    rollDiceGame,
    playRussianRoulette,
    setHeating,
    saveGame,
    loadGame,
  } = useGameStore();

  // Dice game state
  const [diceResult, setDiceResult] = useState<{ dice: number[]; won: boolean; netGain: number } | null>(null);

  // Russian roulette state
  const [rouletteResult, setRouletteResult] = useState<{ roll: number; survived: boolean } | null>(null);

  // Toast notification state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const [showChoices, setShowChoices] = useState(false);

  const currentEvent = getCurrentEvent();

  useEffect(() => {
    if (currentEvent) {
      setDisplayedText('');
      setIsTyping(true);
      setShowChoices(false);

      let index = 0;
      const text = currentEvent.description;
      const interval = setInterval(() => {
        if (index < text.length) {
          setDisplayedText(text.slice(0, index + 1));
          index++;
        } else {
          clearInterval(interval);
          setIsTyping(false);
          setTimeout(() => setShowChoices(true), 500);
        }
      }, 20);

      return () => clearInterval(interval);
    }
  }, [currentEventId, currentEvent]);

  const handleChoice = (choice: Choice) => {
    // Reset dice and roulette result for new choices
    setDiceResult(null);
    setRouletteResult(null);

    // Handle special actions before applying stat changes
    if (choice.specialAction === 'near_death') {
      triggerNearDeath();
      setCurrentEvent(choice.nextEventId);
      return;
    }

    if (choice.specialAction === 'set_shelter') {
      const shelterType = choice.nextEventId.includes('villa') ? 'villa' : 'bunker';
      setShelterType(shelterType);
    }

    if (choice.specialAction === 'trade_supplies_ammo') {
      // Trade 10 supplies for 5 ammo
      const success = tradeSuppliesForAmmo(10);
      if (success) {
        setCurrentEvent(choice.nextEventId);
      }
      return;
    }

    if (choice.specialAction === 'trade_ammo_supplies') {
      // Trade 5 ammo for 10 supplies
      const success = tradeAmmoForSupplies(5);
      if (success) {
        setCurrentEvent(choice.nextEventId);
      }
      return;
    }

    if (choice.specialAction === 'dice_game') {
      // Roll dice with default bet of 10 supplies
      const result = rollDiceGame(10);
      setDiceResult(result);
      setCurrentEvent(choice.nextEventId);
      return;
    }

    if (choice.specialAction === 'return_home') {
      // Go home without advancing the day
      setCurrentEvent(choice.nextEventId);
      return;
    }

    if (choice.specialAction === 'remove_partner') {
      removePartner('lime');
    }

    if (choice.specialAction === 'add_flag' && choice.flagToAdd) {
      addFlag(choice.flagToAdd);
    }

    // Handle Russian Roulette
    if (choice.specialAction === 'russian_roulette') {
      const result = playRussianRoulette(choice.rouletteReward || 100);
      setRouletteResult(result);
      setCurrentEvent(choice.nextEventId);
      return;
    }

    // Handle Fortify Shelter (heating)
    if (choice.specialAction === 'fortify_shelter') {
      setHeating();
    }

    // Handle Game Over trigger
    if (choice.specialAction === 'game_over') {
      // End the game (for true endings like game over)
      addEnding(choice.ending || '死亡');
      // For truly instant game over, we just set the ending
      // The actual game over will be triggered by the next event
    }

    applyChoiceResult(
      choice.statChanges.supplies || 0,
      choice.statChanges.ammo || 0,
      choice.statChanges.humanity || 0
    );

    // Show stat change toast notification
    const changes: string[] = [];
    if (choice.statChanges.supplies !== undefined && choice.statChanges.supplies !== 0) {
      changes.push(`物资 ${choice.statChanges.supplies > 0 ? '+' : ''}${choice.statChanges.supplies}`);
    }
    if (choice.statChanges.ammo !== undefined && choice.statChanges.ammo !== 0) {
      changes.push(`弹药 ${choice.statChanges.ammo > 0 ? '+' : ''}${choice.statChanges.ammo}`);
    }
    if (choice.statChanges.humanity !== undefined && choice.statChanges.humanity !== 0) {
      changes.push(`人性 ${choice.statChanges.humanity > 0 ? '+' : ''}${choice.statChanges.humanity}`);
    }
    if (changes.length > 0) {
      setToastMessage(changes.join(' | '));
      setTimeout(() => setToastMessage(null), 3000);
    }

    if (choice.specialAction === 'recruit_partner' && choice.partnerToRecruit) {
      addPartner(choice.partnerToRecruit);
    }

    if (choice.specialAction === 'add_item' && choice.itemToAdd) {
      addItem(choice.itemToAdd);
    }

    if (choice.ending) {
      addEnding(choice.ending);
    }

    // Handle partner removal (general)
    if (choice.specialAction === 'remove_partner_evelyn') {
      removePartner('evelyn');
    }

    // Handle John rescue flag
    if (choice.specialAction === 'save_john') {
      addFlag('saved_john');
      removePartner('evelyn');
      addPartner({
        id: 'john',
        name: '约翰博士',
        dailySupplyCost: 5,
        icon: '👨‍🔬',
        description: '顶尖科学家，能研发丧尸血清',
      });
    }

    // Handle not saving John
    if (choice.specialAction === 'not_save_john') {
      addFlag('not_saved_john');
    }

    // Handle save Evelyn
    if (choice.specialAction === 'save_evelyn') {
      addFlag('saved_evelyn');
    }

    // Handle save John with Evelyn sacrifice
    if (choice.specialAction === 'save_john_sacrifice_evelyn') {
      addFlag('saved_john');
      addFlag('sacrificed_evelyn');
      removePartner('evelyn');
    }

    // Handle promise route
    if (choice.specialAction === 'promise_route') {
      addFlag('promise_route');
    }

    // Handle add promise badge
    if (choice.specialAction === 'add_promise_badge') {
      addEnding('承诺');
    }

    // Handle multiple addEndings
    if (choice.addEnding) {
      addEnding(choice.addEnding);
    }
    if (choice.addEnding2) {
      addEnding(choice.addEnding2);
    }

    if (choice.flagToAdd) {
      addFlag(choice.flagToAdd);
    }

    if (choice.flagToRemove) {
      removeFlag(choice.flagToRemove);
    }

    // Don't advance day for certain special actions
    const skipAdvanceDayActions = ['set_shelter', 'return_home'] as const;
    if (!skipAdvanceDayActions.includes(choice.specialAction as typeof skipAdvanceDayActions[number])) {
      advanceDay();
    }
    setCurrentEvent(choice.nextEventId);
  };

  const getStatColor = (stat: 'supplies' | 'ammo' | 'humanity' | 'day') => {
    switch (stat) {
      case 'supplies':
        return 'text-orange-500';
      case 'ammo':
        return 'text-yellow-500';
      case 'humanity':
        return 'text-green-500';
      case 'day':
        return 'text-purple-500';
    }
  };

  const getStatBg = (stat: 'supplies' | 'ammo' | 'humanity' | 'day') => {
    switch (stat) {
      case 'supplies':
        return 'bg-orange-500/10 border-orange-500/30';
      case 'ammo':
        return 'bg-yellow-500/10 border-yellow-500/30';
      case 'humanity':
        return 'bg-green-500/10 border-green-500/30';
      case 'day':
        return 'bg-purple-500/10 border-purple-500/30';
    }
  };

  if (!gameStarted) {
    return <StartScreen onStart={startGame} />;
  }

  if (isGameOver) {
    return (
      <GameOverScreen
        victory={isVictory}
        day={day}
        endings={achievedEndings}
        onRestart={restartGame}
      />
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 noise-overlay scanlines">
      <TopBar
        stats={stats}
        partners={partners}
        getDayDisplay={getDayDisplay}
        getStatColor={getStatColor}
        getStatBg={getStatBg}
        getTotalDailyCost={getTotalDailyCost}
        onSave={() => {
          saveGame();
          setToastMessage('游戏已保存 ✓');
          setTimeout(() => setToastMessage(null), 3000);
        }}
        onLoad={() => {
          const success = loadGame();
          if (success) {
            setToastMessage('存档已读取 ✓');
          } else {
            setToastMessage('没有找到存档');
          }
          setTimeout(() => setToastMessage(null), 3000);
        }}
      />

      {/* Toast notification */}
      {toastMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 animate-fade-in">
          <div className="bg-zinc-900/95 backdrop-blur-sm border border-zinc-700 px-6 py-3 rounded-lg shadow-2xl">
            <p className="text-zinc-200 font-medium">{toastMessage}</p>
          </div>
        </div>
      )}

      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <EventCard
          event={currentEvent}
          displayedText={displayedText}
          isTyping={isTyping}
        />

        <ChoiceSection
          choices={currentEvent?.choices || []}
          showChoices={showChoices}
          isTyping={isTyping}
          onChoice={handleChoice}
          inventory={inventory}
          diceResult={diceResult}
          rouletteResult={rouletteResult}
        />
      </main>

      <InventoryBar
        inventory={inventory}
        partners={partners}
      />
    </div>
  );
}

function StartScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 flex flex-col items-center justify-center noise-overlay scanlines px-4">
      <div className="text-center max-w-2xl">
        <h1
          className="text-5xl md:text-7xl font-black mb-4 glitch tracking-wider"
          data-text="惊变100天"
        >
          惊变100天
        </h1>
        <p className="text-zinc-500 text-xl mb-2 tracking-widest uppercase">
          100 Days of Mutation
        </p>
        <div className="w-32 h-1 bg-gradient-to-r from-purple-500 via-orange-500 to-yellow-500 mx-auto my-8" />

        <p className="text-zinc-400 text-lg leading-relaxed mb-12">
          末日降临，文明崩塌。你只有100天的时间，在这座被遗弃的城市中生存下去。
          <br />
          每一个选择都将决定你的命运。
          <br />
          <span className="text-zinc-500">物资、人性、同伴——你愿意牺牲什么？</span>
        </p>

        <button
          onClick={onStart}
          className="game-btn bg-gradient-to-r from-purple-600 to-orange-600 hover:from-purple-500 hover:to-orange-500 text-white font-bold py-4 px-12 text-xl rounded-lg border border-zinc-700 transition-all duration-300"
        >
          开始游戏
        </button>

        <div className="mt-16 grid grid-cols-3 gap-8 text-center text-sm text-zinc-600">
          <div>
            <div className="text-2xl mb-2">🍖</div>
            <div className="text-orange-500">物资</div>
            <div className="text-xs mt-1">生存的基础</div>
          </div>
          <div>
            <div className="text-2xl mb-2">💫</div>
            <div className="text-green-500">人性</div>
            <div className="text-xs mt-1">灵魂的底线</div>
          </div>
          <div>
            <div className="text-2xl mb-2">👥</div>
            <div className="text-purple-500">同伴</div>
            <div className="text-xs mt-1">羁绊与代价</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function GameOverScreen({
  victory,
  day,
  endings,
  onRestart,
}: {
  victory: boolean;
  day: number;
  endings: string[];
  onRestart: () => void;
}) {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 flex flex-col items-center justify-center noise-overlay scanlines px-4">
      <div className="text-center max-w-2xl">
        <div className={`text-6xl mb-6 ${victory ? 'animate-pulse' : ''}`}>
          {victory ? '🎉' : '💀'}
        </div>

        <h1 className="text-4xl font-bold mb-4">
          {victory ? '生存成功' : '游戏结束'}
        </h1>

        <p className="text-zinc-400 text-lg mb-6">
          {victory
            ? '恭喜你在这片废墟中存活了100天。'
            : `你在第${day}天倒下了。`}
        </p>

        {endings.length > 0 && (
          <div className="bg-zinc-900 rounded-lg p-6 mb-8 border border-zinc-800">
            <h2 className="text-purple-400 font-bold mb-4">已解锁结局</h2>
            <div className="flex flex-wrap gap-2 justify-center">
              {endings.map((ending, i) => (
                <span
                  key={i}
                  className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-sm"
                >
                  {ending}
                </span>
              ))}
            </div>
          </div>
        )}

        <button
          onClick={onRestart}
          className="game-btn bg-gradient-to-r from-zinc-800 to-zinc-700 hover:from-zinc-700 hover:to-zinc-600 text-white font-bold py-3 px-8 text-lg rounded-lg border border-zinc-600 transition-all duration-300"
        >
          重新开始
        </button>
      </div>
    </div>
  );
}

function TopBar({
  stats,
  partners,
  getDayDisplay,
  getStatColor,
  getStatBg,
  getTotalDailyCost,
  onSave,
  onLoad,
}: {
  stats: { supplies: number; ammo: number; humanity: number };
  partners: { id: string; name: string; icon: string }[];
  getDayDisplay: () => string;
  getStatColor: (s: 'supplies' | 'ammo' | 'humanity' | 'day') => string;
  getStatBg: (s: 'supplies' | 'ammo' | 'humanity' | 'day') => string;
  getTotalDailyCost: () => number;
  onSave: () => void;
  onLoad: () => void;
}) {
  return (
    <header className="sticky top-0 z-50 bg-zinc-950/95 backdrop-blur-sm border-b border-zinc-800">
      <div className="container mx-auto px-4 py-3">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${getStatBg('day')}`}>
            <span className="text-xl">📅</span>
            <span className={`font-mono font-bold ${getStatColor('day')}`}>
              {getDayDisplay()}
            </span>
            <span className="text-zinc-500 text-xs">
              (-{getTotalDailyCost()}/天)
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <StatBadge
              icon="🍖"
              label="物资"
              value={stats.supplies}
              color={getStatColor('supplies')}
              bg={getStatBg('supplies')}
            />
            <StatBadge
              icon="🔫"
              label="弹药"
              value={stats.ammo}
              color={getStatColor('ammo')}
              bg={getStatBg('ammo')}
            />
            <StatBadge
              icon="💫"
              label="人性"
              value={stats.humanity}
              color={getStatColor('humanity')}
              bg={getStatBg('humanity')}
            />

            {/* Save/Load buttons */}
            <div className="flex items-center gap-1 ml-2 pl-2 border-l border-zinc-700">
              <button
                onClick={onSave}
                className="px-2 py-1 text-xs bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-zinc-200 rounded border border-zinc-700 transition-colors"
                title="保存游戏"
              >
                💾 存档
              </button>
              <button
                onClick={onLoad}
                className="px-2 py-1 text-xs bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-zinc-200 rounded border border-zinc-700 transition-colors"
                title="读取存档"
              >
                📂 读档
              </button>
            </div>
          </div>

          {partners.length > 0 && (
            <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-purple-500/10 border border-purple-500/30">
              <span className="text-purple-400 text-sm">同伴:</span>
              <div className="flex gap-1">
                {partners.map((p) => (
                  <span key={p.id} title={p.name}>
                    {p.icon}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function StatBadge({
  icon,
  label,
  value,
  color,
  bg,
}: {
  icon: string;
  label: string;
  value: number;
  color: string;
  bg: string;
}) {
  return (
    <div className={`flex items-center gap-2 px-3 py-1 rounded-lg border ${bg}`}>
      <span className="text-lg">{icon}</span>
      <div className="flex flex-col">
        <span className="text-zinc-500 text-xs">{label}</span>
        <span className={`font-mono font-bold ${color}`}>{value}</span>
      </div>
    </div>
  );
}

function EventCard({
  event,
  displayedText,
  isTyping,
}: {
  event: Event | undefined;
  displayedText: string;
  isTyping: boolean;
}) {
  if (!event) return null;

  const getCategoryColor = (category?: string) => {
    switch (category) {
      case 'combat':
        return 'border-red-500/50 text-red-400';
      case 'social':
        return 'border-blue-500/50 text-blue-400';
      case 'exploration':
        return 'border-yellow-500/50 text-yellow-400';
      case 'crisis':
        return 'border-orange-500/50 text-orange-400';
      case 'ending':
        return 'border-purple-500/50 text-purple-400';
      default:
        return 'border-zinc-500/50 text-zinc-400';
    }
  };

  return (
    <div className="bg-zinc-900/80 rounded-xl border border-zinc-800 overflow-hidden shadow-2xl mb-8">
      <div className="bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-900 px-6 py-4 border-b border-zinc-800">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-zinc-100">{event.title}</h2>
          {event.category && (
            <span
              className={`px-3 py-1 rounded-full text-xs font-medium border ${getCategoryColor(event.category)}`}
            >
              {event.category.toUpperCase()}
            </span>
          )}
        </div>
      </div>

      <div className="p-6 md:p-8">
        <div className="prose prose-invert prose-zinc max-w-none">
          {displayedText.split('\n').map((line, i) => (
            <p
              key={i}
              className={`text-zinc-300 leading-relaxed mb-4 ${
                line.trim() === '' ? 'h-4' : ''
              }`}
            >
              {line}
            </p>
          ))}
        </div>

        {isTyping && (
          <div className="flex items-center gap-2 mt-6 text-zinc-500">
            <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
            <span className="text-sm">读取中...</span>
          </div>
        )}
      </div>
    </div>
  );
}

function ChoiceSection({
  choices,
  showChoices,
  isTyping,
  onChoice,
  inventory,
  diceResult,
  rouletteResult,
}: {
  choices: Choice[];
  showChoices: boolean;
  isTyping: boolean;
  onChoice: (choice: Choice) => void;
  inventory: string[];
  diceResult?: { dice: number[]; won: boolean; netGain: number } | null;
  rouletteResult?: { roll: number; survived: boolean } | null;
}) {
  const canSelectChoice = (choice: Choice) => {
    // Check required item
    if (choice.requiredItem && !inventory.includes(choice.requiredItem)) {
      return false;
    }
    // Check required partner
    if (choice.requiredPartner) {
      return false;
    }
    // Check custom condition if defined
    if (choice.condition) {
      const state = useGameStore.getState();
      if (!choice.condition(state)) {
        return false;
      }
    }
    return true;
  };

  const getChoiceIcon = (choice: Choice) => {
    if (choice.specialAction === 'recruit_partner') return '👥';
    if (choice.specialAction === 'remove_partner') return '💔';
    if (choice.specialAction === 'dice_game') return '🎲';
    if (choice.specialAction === 'trade_supplies_ammo' || choice.specialAction === 'trade_ammo_supplies') return '🔄';
    if (choice.specialAction === 'return_home') return '🏠';
    if (choice.ending) return '🏆';
    if (choice.statChanges.supplies && choice.statChanges.supplies > 0)
      return '📦';
    if (choice.statChanges.ammo && choice.statChanges.ammo > 0) return '🔫';
    if (choice.statChanges.humanity && choice.statChanges.humanity > 0)
      return '💫';
    return '➡️';
  };

  return (
    <div className="space-y-3">
      {/* Dice Game Result */}
      {diceResult && (
        <div className={`p-4 rounded-xl border ${
          diceResult.won
            ? 'bg-green-900/30 border-green-700'
            : 'bg-red-900/30 border-red-700'
        }`}>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl">🎲</span>
            <span className="text-lg font-bold">{diceResult.won ? '你赢了！' : '你输了！'}</span>
          </div>
          <div className="text-3xl font-mono tracking-wider mb-2">
            {diceResult.dice.join(' · ')}
          </div>
          <p className="text-sm">
            {diceResult.won
              ? `恭喜获胜！获得 +${diceResult.netGain} 物资`
              : `遗憾失败！失去 10 物资`
            }
          </p>
        </div>
      )}

      {/* Russian Roulette Result */}
      {rouletteResult && (
        <div className={`p-4 rounded-xl border ${
          rouletteResult.survived
            ? 'bg-green-900/30 border-green-700'
            : 'bg-red-900/30 border-red-700'
        }`}>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-2xl">💀</span>
            <span className="text-lg font-bold">
              {rouletteResult.survived ? '你活下来了！' : '你死了！'}
            </span>
          </div>
          <p className="text-2xl font-mono mb-2">
            弹孔位置: {rouletteResult.roll} {rouletteResult.roll === 4 ? '💥' : '✓'}
          </p>
          <p className="text-sm">
            {rouletteResult.survived
              ? '恭喜获胜！获得 +100 物资'
              : '获得结局词条《我不是主角》'
            }
          </p>
        </div>
      )}

      {!isTyping && (
        <div className="text-zinc-500 text-sm mb-4 flex items-center gap-2">
          <span>做出你的选择:</span>
          <div className="flex-1 h-px bg-gradient-to-r from-zinc-700 to-transparent" />
        </div>
      )}

      {choices.map((choice, index) => (
        <button
          key={choice.id}
          onClick={() => onChoice(choice)}
          disabled={!showChoices || !canSelectChoice(choice)}
          className={`w-full text-left p-5 rounded-xl border transition-all duration-300 game-btn ${
            showChoices && canSelectChoice(choice)
              ? 'bg-zinc-900/90 hover:bg-zinc-800 border-zinc-700 hover:border-zinc-600 cursor-pointer'
              : 'bg-zinc-950 border-zinc-800 opacity-50 cursor-not-allowed'
          }`}
          style={{
            animationDelay: showChoices ? `${index * 100}ms` : '0ms',
          }}
        >
          <div className="flex items-start gap-4">
            <span className="text-2xl mt-1">{getChoiceIcon(choice)}</span>
            <div className="flex-1">
              <p className="text-zinc-100 font-medium text-lg mb-2">
                {choice.text}
              </p>
              <div className="flex flex-wrap gap-3 text-sm">
                {/* Stat preview hidden for suspense - shown via toast after choice */}
                {choice.requiredItem && (
                  <span className="text-zinc-500">
                    需要: {choice.requiredItem}
                  </span>
                )}
                {choice.ending && (
                  <span className="text-purple-400">🏆 {choice.ending}</span>
                )}
              </div>
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}

function InventoryBar({
  inventory,
  partners,
}: {
  inventory: string[];
  partners: { id: string; name: string; icon: string; description: string }[];
}) {
  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-zinc-950/95 backdrop-blur-sm border-t border-zinc-800 py-3 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="flex flex-wrap items-center gap-6">
          {inventory.length > 0 && (
            <div className="flex items-center gap-3">
              <span className="text-zinc-500 text-sm">物品:</span>
              <div className="flex gap-2">
                {inventory.map((item, i) => (
                  <span
                    key={i}
                    className="bg-zinc-800 px-3 py-1 rounded-full text-sm text-zinc-300 border border-zinc-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          {partners.length > 0 && (
            <div className="flex items-center gap-3">
              <span className="text-zinc-500 text-sm">同伴:</span>
              <div className="flex gap-2">
                {partners.map((p) => (
                  <span
                    key={p.id}
                    className="bg-purple-500/20 px-3 py-1 rounded-full text-sm text-purple-300 border border-purple-500/30"
                    title={p.description}
                  >
                    {p.icon} {p.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </footer>
  );
}

export default App;
