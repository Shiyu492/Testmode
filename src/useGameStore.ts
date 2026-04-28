import { create } from 'zustand';
import type { Partner, GameState, Event } from './types';
import { dummyEvents } from './events';
import { events100day } from './events100day';
import { endgameEvents } from './endgameEvents';
import { explorationEvents, EXPLORATION_LOCATIONS } from './explorationEvents';

// ============================================================
// Exploration Helper Functions
// ============================================================

// Randomly select an exploration location
export const getRandomExplorationLocation = (): string => {
  const index = Math.floor(Math.random() * EXPLORATION_LOCATIONS.length);
  return EXPLORATION_LOCATIONS[index];
};

// Check if current event is an exploration event
export const isExplorationEvent = (eventId: string): boolean => {
  return eventId.startsWith('explore_') || eventId === 'explore_location_select';
};

interface GameActions {
  // Core game actions
  advanceDay: (eventSupplyCost?: number) => void;
  applyChoiceResult: (suppliesChange: number, ammoChange: number, humanityChange: number) => void;
  setCurrentEvent: (eventId: string) => void;

  // Partner management
  addPartner: (partner: Partner) => void;
  removePartner: (partnerId: string) => void;

  // Inventory management
  addItem: (item: string) => void;
  removeItem: (item: string) => void;

  // Ending tracking
  addEnding: (endingName: string) => void;

  // Special events
  triggerNearDeath: () => void;

  // Trading
  tradeSuppliesForAmmo: (suppliesAmount: number) => boolean;
  tradeAmmoForSupplies: (ammoAmount: number) => boolean;

  // Dice game
  rollDiceGame: (betAmount: number) => { dice: number[]; won: boolean; netGain: number };

  // Game flow
  startGame: () => void;
  restartGame: () => void;
  endGame: (victory?: boolean) => void;

  // Shelter tracking
  setShelterType: (type: 'villa' | 'bunker') => void;

  // Event tracking
  markEventTriggered: (eventId: string) => void;
  isEventTriggered: (eventId: string) => boolean;

  // Flag tracking
  addFlag: (flagName: string) => void;
  removeFlag: (flagName: string) => void;
  hasFlag: (flagName: string) => boolean;

  // Heating system
  setHeating: () => void;

  // Save/Load system
  saveGame: () => void;
  loadGame: () => boolean;

  // Russian roulette
  playRussianRoulette: (reward: number) => { roll: number; survived: boolean };

  // Getters
  getCurrentEvent: () => Event | undefined;
  getTotalDailyCost: () => number;
  getDayDisplay: () => string;
  getGameState: () => GameState;
}

const BASE_DAILY_COST = 5;
const BASE_DAILY_COST_DAY10 = 10; // Day 10 onwards
const BASE_DAILY_COST_DAY50 = 20; // Day 50 onwards (weather gets colder)
const DAY_10_THRESHOLD = 10;
const DAY_50_THRESHOLD = 50;
const HEATING_REDUCTION = 5; // Fortify shelter reduces daily cost by 5

const STARTING_STATS = {
  supplies: 50,
  ammo: 10,
  humanity: 50,
};

// Helper function to generate generic "quiet day" events for filler days
function generateQuietDayEvent(state: GameState): Event {
  const currentDay = state.day;
  const nextDay = currentDay + 1;

  // Determine the next event ID based on the next day
  let nextEventId: string;

  // Day 80 is the major divergence point - route to endgame
  if (currentDay === 79) {
    // Check if player has the Time Traveler badge for special routing
    if (state.achievedEndings.includes('穿越者')) {
      nextEventId = 'timetraveler_day80';
    } else {
      nextEventId = 'day80_choice';
    }
  } else if (nextDay > 100) {
    // Game ends after day 100
    nextEventId = 'game_over';
  } else {
    // Check if there's a specific day intro for the next day
    const nextDayIntro = events100day.find(e => e.id === `day${nextDay}_intro`);
    if (nextDayIntro) {
      nextEventId = `day${nextDay}_intro`;
    } else {
      // No specific event for next day, will trigger another quiet day
      nextEventId = `quiet_day_${nextDay}`;
    }
  }

  return {
    id: `quiet_day_${currentDay}`,
    title: `惊变第${currentDay}天 · 平静的一天`,
    description: `今天无事发生，你平安地度过了一天。

外面的世界依然充满危险，但你今天没有遇到任何意外。
在庇护所里休整，保存体力，为明天做准备。`,
    category: 'survival',
    choices: [
      {
        id: `quiet_day_${currentDay}_continue`,
        text: '下一天',
        statChanges: { supplies: 0, ammo: 0, humanity: 0 },
        nextEventId: nextEventId,
      },
    ],
  };
}

const initialState: GameState = {
  day: -6, // -6 hours before Day 1
  hour: 0,
  stats: { ...STARTING_STATS },
  partners: [],
  inventory: [],
  achievedEndings: [],
  currentEventId: 'prologue_rebirth', // Start with the new 100-day prologue
  isGameOver: false,
  isVictory: false,
  gameStarted: false,
  shelterType: undefined,
  triggeredEvents: [],
  flags: [],
  hasHeating: false,
};

export const useGameStore = create<GameState & GameActions>((set, get) => ({
  ...initialState,

  startGame: () => set({ gameStarted: true }),

  restartGame: () => set({ ...initialState, gameStarted: true }),

  getTotalDailyCost: () => {
    const state = get();
    const partnerCost = state.partners.reduce((sum, p) => sum + p.dailySupplyCost, 0);
    // Base cost increases at day 10 and day 50
    let baseCost = BASE_DAILY_COST;
    if (state.day >= DAY_50_THRESHOLD) {
      baseCost = BASE_DAILY_COST_DAY50;
    } else if (state.day >= DAY_10_THRESHOLD) {
      baseCost = BASE_DAILY_COST_DAY10;
    }
    // Apply heating reduction
    const heatingReduction = state.hasHeating ? HEATING_REDUCTION : 0;
    return baseCost + partnerCost - heatingReduction;
  },

  getDayDisplay: () => {
    const state = get();
    if (state.hour < 24) {
      return `第0天 - ${state.hour}:00`;
    }
    const actualDay = Math.floor(state.hour / 24) + 1;
    const hourOfDay = state.hour % 24;
    return `第${actualDay}天 - ${hourOfDay}:00`;
  },

  setShelterType: (type: 'villa' | 'bunker') => {
    set({ shelterType: type });
  },

  markEventTriggered: (eventId: string) => {
    const state = get();
    if (!state.triggeredEvents.includes(eventId)) {
      set({ triggeredEvents: [...state.triggeredEvents, eventId] });
    }
  },

  isEventTriggered: (eventId: string) => {
    const state = get();
    return state.triggeredEvents.includes(eventId);
  },

  addFlag: (flagName: string) => {
    const state = get();
    if (!state.flags.includes(flagName)) {
      set({ flags: [...state.flags, flagName] });
    }
  },

  removeFlag: (flagName: string) => {
    const state = get();
    set({ flags: state.flags.filter(f => f !== flagName) });
  },

  hasFlag: (flagName: string) => {
    const state = get();
    return state.flags.includes(flagName);
  },

  setHeating: () => {
    set({ hasHeating: true });
  },

  saveGame: () => {
    const state = get();
    const saveData = {
      day: state.day,
      hour: state.hour,
      stats: state.stats,
      partners: state.partners,
      inventory: state.inventory,
      achievedEndings: state.achievedEndings,
      currentEventId: state.currentEventId,
      shelterType: state.shelterType,
      triggeredEvents: state.triggeredEvents,
      flags: state.flags,
      hasHeating: state.hasHeating,
    };
    localStorage.setItem('apocalypse100_save', JSON.stringify(saveData));
  },

  loadGame: () => {
    const saveString = localStorage.getItem('apocalypse100_save');
    if (!saveString) {
      return false;
    }
    try {
      const saveData = JSON.parse(saveString);
      set({
        day: saveData.day,
        hour: saveData.hour,
        stats: saveData.stats,
        partners: saveData.partners || [],
        inventory: saveData.inventory || [],
        achievedEndings: saveData.achievedEndings || [],
        currentEventId: saveData.currentEventId,
        shelterType: saveData.shelterType,
        triggeredEvents: saveData.triggeredEvents || [],
        flags: saveData.flags || [],
        hasHeating: saveData.hasHeating || false,
        isGameOver: false,
        isVictory: false,
        gameStarted: true,
      });
      return true;
    } catch (e) {
      console.error('Failed to load save data:', e);
      return false;
    }
  },

  playRussianRoulette: (reward: number) => {
    // Roll 1-6, if it's 4, player dies
    const roll = Math.floor(Math.random() * 6) + 1;
    const survived = roll !== 4;

    if (survived) {
      const state = get();
      set({
        stats: {
          ...state.stats,
          supplies: state.stats.supplies + reward,
        },
      });
    } else {
      // Player died
      set({ isGameOver: true });
    }

    return { roll, survived };
  },

  getGameState: () => {
    return get();
  },

  advanceDay: (eventSupplyCost = 0) => {
    const state = get();
    const totalCost = state.getTotalDailyCost() + eventSupplyCost;
    const newSupplies = state.stats.supplies - totalCost;
    const newHour = state.hour + 6;

    if (newSupplies < 0) {
      if (state.partners.length > 0) {
        // Convert partner to supplies event
        const weakestPartner = state.partners.reduce((min, p) =>
          p.dailySupplyCost < min.dailySupplyCost ? p : min
        );

        const suppliesGained = Math.floor(Math.random() * 15) + 10;
        set({
          hour: newHour,
          day: Math.floor(newHour / 24) + 1,
          partners: state.partners.filter(p => p.id !== weakestPartner.id),
          stats: {
            ...state.stats,
            supplies: newSupplies + suppliesGained,
          },
        });
      } else {
        // Game Over
        set({ isGameOver: true });
      }
    } else {
      const newDay = Math.floor(newHour / 24) + 1;
      set({
        hour: newHour,
        day: newDay,
        stats: { ...state.stats, supplies: newSupplies },
      });

      // Check for victory condition
      if (newDay > 100) {
        get().endGame(true);
      }
    }
  },

  applyChoiceResult: (suppliesChange, ammoChange, humanityChange) => {
    const state = get();
    set({
      stats: {
        supplies: Math.max(0, state.stats.supplies + suppliesChange),
        ammo: Math.max(0, state.stats.ammo + ammoChange),
        humanity: Math.max(0, Math.min(100, state.stats.humanity + humanityChange)),
      },
    });
  },

  setCurrentEvent: (eventId: string) => {
    set({ currentEventId: eventId });
  },

  addPartner: (partner: Partner) => {
    const state = get();
    if (!state.partners.find(p => p.id === partner.id)) {
      set({ partners: [...state.partners, partner] });
    }
  },

  removePartner: (partnerId: string) => {
    const state = get();
    set({ partners: state.partners.filter(p => p.id !== partnerId) });
  },

  addItem: (item: string) => {
    const state = get();
    if (!state.inventory.includes(item)) {
      set({ inventory: [...state.inventory, item] });
    }
  },

  removeItem: (item: string) => {
    const state = get();
    set({ inventory: state.inventory.filter(i => i !== item) });
  },

  addEnding: (endingName: string) => {
    const state = get();
    if (!state.achievedEndings.includes(endingName)) {
      set({ achievedEndings: [...state.achievedEndings, endingName] });
    }
  },

  triggerNearDeath: () => {
    const state = get();
    if (state.stats.supplies >= 30) {
      set({
        stats: { ...state.stats, supplies: state.stats.supplies - 30 },
      });
    } else {
      set({ isGameOver: true });
    }
  },

  // Trading: 10 supplies for 5 ammo
  tradeSuppliesForAmmo: (suppliesAmount: number) => {
    const state = get();
    if (state.stats.supplies >= suppliesAmount) {
      const ammoGained = Math.floor(suppliesAmount / 2);
      set({
        stats: {
          ...state.stats,
          supplies: state.stats.supplies - suppliesAmount,
          ammo: state.stats.ammo + ammoGained,
        },
      });
      return true;
    }
    return false;
  },

  // Trading: 5 ammo for 10 supplies
  tradeAmmoForSupplies: (ammoAmount: number) => {
    const state = get();
    if (state.stats.ammo >= ammoAmount) {
      const suppliesGained = ammoAmount * 2;
      set({
        stats: {
          ...state.stats,
          supplies: state.stats.supplies + suppliesGained,
          ammo: state.stats.ammo - ammoAmount,
        },
      });
      return true;
    }
    return false;
  },

  // Dice game: Roll 4 dice
  // If all 4 are unique, player wins (gets half bet + original back)
  // If there are duplicates, player loses the bet
  rollDiceGame: (betAmount: number) => {
    const state = get();
    if (state.stats.supplies < betAmount) {
      return { dice: [], won: false, netGain: 0 };
    }

    // Roll 4 dice (1-6 each)
    const dice = [
      Math.floor(Math.random() * 6) + 1,
      Math.floor(Math.random() * 6) + 1,
      Math.floor(Math.random() * 6) + 1,
      Math.floor(Math.random() * 6) + 1,
    ];

    // Check if all 4 are unique
    const unique = new Set(dice).size === 4;
    let netGain = 0;

    if (unique) {
      // Win: get half bet back + original bet
      netGain = betAmount + Math.floor(betAmount / 2);
      set({
        stats: {
          ...state.stats,
          supplies: state.stats.supplies + netGain,
        },
      });
    } else {
      // Lose: lose the bet
      netGain = -betAmount;
      set({
        stats: {
          ...state.stats,
          supplies: state.stats.supplies - betAmount,
        },
      });
    }

    return { dice, won: unique, netGain };
  },

  getCurrentEvent: () => {
    const state = get();
    // Check all event sources: 100day, dummy, endgame, and exploration events
    const specificEvent = events100day.find(e => e.id === state.currentEventId)
      || dummyEvents.find(e => e.id === state.currentEventId)
      || endgameEvents.find(e => e.id === state.currentEventId)
      || explorationEvents.find(e => e.id === state.currentEventId);

    if (specificEvent) {
      return specificEvent;
    }

    // No specific event found - generate generic "quiet day" event
    // This handles all the filler days (47-51, 53-59, 61-69, 71-79, 81-84, etc.)
    return generateQuietDayEvent(state);
  },

  endGame: (victory = false) => {
    set({ isGameOver: true, isVictory: victory });
  },
}));

// Predefined partners
export const DEFAULT_PARTNERS: Record<string, Partner> = {
  dog: {
    id: 'dog',
    name: '旺财',
    dailySupplyCost: 3,
    icon: '🐕',
    description: '忠诚的伙伴，不消耗弹药就能发现危险',
  },
  survivor: {
    id: 'survivor',
    name: '幸存者',
    dailySupplyCost: 5,
    icon: '👤',
    description: '需要食物，但能帮你搬运更多物资',
  },
  lime: {
    id: 'lime',
    name: '莱姆',
    dailySupplyCost: 0,
    icon: '🐕',
    description: '忠诚的伙伴！庇护所里囤积了大量狗粮，因此不会消耗你的物资。',
  },
  black: {
    id: 'black',
    name: '布莱克',
    dailySupplyCost: 10,
    icon: '🧔',
    description: '别墅的原本主人，看起来很和善，但眼神里有一丝随时都可能爆发的狠辣。',
  },
  luna: {
    id: 'luna',
    name: '露娜',
    dailySupplyCost: 5,
    icon: '👩',
    description: '一位善良的女孩，可能会为你在末世中生存带来一丝人性的温暖。',
  },
  evelyn: {
    id: 'evelyn',
    name: '伊芙琳',
    dailySupplyCost: 10,
    icon: '🔥',
    description: '如果可以死的很帅的话，我愿意付出生命，无意义的生存与丧尸并无区别。',
  },
};

// Predefined items
export const DEFAULT_ITEMS = [
  { name: '收音机', description: '可以提前获知危险', icon: '📻' },
  { name: '肾上腺素', description: '紧急治疗，+20人性值', icon: '💉' },
  { name: '消音器', description: '减少战斗时的弹药消耗', icon: '🔇' },
  { name: '地图', description: '显示隐藏事件位置', icon: '🗺️' },
];
