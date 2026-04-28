export interface Partner {
  id: string;
  name: string;
  dailySupplyCost: number;
  icon: string;
  description: string;
}

export interface StatChanges {
  supplies?: number;
  ammo?: number;
  humanity?: number;
}

// Condition function type for conditional choices/events
export type ConditionFunc = (state: GameState) => boolean;

export interface Choice {
  id: string;
  text: string;
  statChanges: StatChanges;
  requiredItem?: string;
  requiredPartner?: string;
  nextEventId: string;
  ending?: string;
  specialAction?: 'recruit_partner' | 'remove_partner' | 'use_item' | 'near_death' | 'add_item' | 'set_shelter' | 'trade_supplies_ammo' | 'trade_ammo_supplies' | 'dice_game' | 'return_home' | 'win_ending' | 'lose_partner' | 'add_flag' | 'remove_flag' | 'russian_roulette' | 'game_over' | 'fortify_shelter' | 'remove_partner_evelyn' | 'save_john' | 'not_save_john' | 'save_evelyn' | 'save_john_sacrifice_evelyn' | 'promise_route' | 'add_promise_badge';
  partnerToRecruit?: Partner;
  partnerToRemove?: string;
  itemToAdd?: string;
  // For add_flag action
  flagToAdd?: string;
  // For remove_flag action
  flagToRemove?: string;
  // For adding multiple endings
  addEnding?: string;
  addEnding2?: string;
  // For russian_roulette: supplies to gain if survive
  rouletteReward?: number;
  // Conditional display - only show choice if condition returns true
  condition?: ConditionFunc;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  image?: string;
  choices: Choice[];
  category?: 'survival' | 'combat' | 'social' | 'exploration' | 'crisis' | 'ending';
  // Conditional event - only accessible if condition returns true
  condition?: ConditionFunc;
}

export interface GameState {
  day: number;
  hour: number;
  stats: {
    supplies: number;
    ammo: number;
    humanity: number;
  };
  partners: Partner[];
  inventory: string[];
  achievedEndings: string[];
  currentEventId: string;
  isGameOver: boolean;
  isVictory: boolean;
  gameStarted: boolean;
  // Track shelter type for conditional events
  shelterType?: 'villa' | 'bunker';
  // Track if specific events have been triggered (for one-time events)
  triggeredEvents: string[];
  // Hidden flags for story progression
  flags: string[];
  // Heating system (fortify shelter)
  hasHeating: boolean;
}
