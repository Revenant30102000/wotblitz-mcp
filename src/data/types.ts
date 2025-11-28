export type TankClass = 'lightTank' | 'mediumTank' | 'heavyTank' | 'AT-SPG';
export type TankType = 'researchable' | 'premium' | 'collector';
export type ShellType = 'AP' | 'APCR' | 'HEAT' | 'HE';
export type GunType = 'regular' | 'autoLoader' | 'autoReloader';

export const NATIONS = [
  'ussr', 'germany', 'usa', 'china', 'france', 'uk', 'japan', 'european', 'other'
] as const;
export type Nation = typeof NATIONS[number];

export interface Shell {
  id: number;
  name: string;
  type: ShellType;
  damage: number;
  penetration: number;
  velocity: number;
  caliber: number;
  normalization?: number;
  ricochet?: number;
  explosionRadius?: number;
}

export interface Gun {
  id: number;
  name: string;
  tier: number;
  damage: number;
  penetration: number;
  dpm: number;
  reloadTime: number;
  aimTime: number;
  accuracy: number;
  depression: number;
  elevation: number;
  shells: Shell[];
  dispersionMoving: number;
  dispersionTraverse: number;
  dispersionAfterShot: number;
  gunType: GunType;
  clipSize?: number;
  clipReload?: number;
  intraClipReload?: number;
  shellCapacity: number;
  unlocks?: ModuleUnlock[];
}

export interface Turret {
  id: number;
  name: string;
  tier: number;
  health: number;
  viewRange: number;
  traverseSpeed: number;
  guns: Gun[];
  yawLimits?: { min: number; max: number };
  armorPlates?: ArmorPlate[];
  unlocks?: ModuleUnlock[];
}

export interface Engine {
  id: number;
  name: string;
  tier: number;
  power: number;
  fireChance: number;
  unlocks?: ModuleUnlock[];
}

export interface Tracks {
  id: number;
  name: string;
  tier: number;
  traverseSpeed: number;
  dispersionMoving: number;
  dispersionTraverse: number;
  terrainResistance: { hard: number; medium: number; soft: number };
  unlocks?: ModuleUnlock[];
}

export interface Armor {
  front: number;
  side: number;
  rear: number;
}

export interface ArmorPlate {
  id: number;
  thickness: number;
  spaced: boolean;
}

export interface DetailedArmor {
  summary: Armor;
  plates: ArmorPlate[];
}

export interface ModuleUnlock {
  moduleType: 'vehicle' | 'turret' | 'gun' | 'engine' | 'chassis';
  moduleName: string;
  cost: number;
  costType: 'xp' | 'seasonal';
}

export interface CombatRole {
  gameMode: string;
  role: string;
}

export interface Tank {
  id: number;
  tag: string;
  name: string;
  shortName?: string;
  nation: Nation;
  tier: number;
  class: TankClass;
  type: TankType;
  health: number;
  hullArmor: Armor;
  hullArmorPlates?: ArmorPlate[];
  speedForward: number;
  speedBackward: number;
  weight: number;
  camouflageStill: number;
  camouflageMoving: number;
  camouflageFiring: number;
  turrets: Turret[];
  engines: Engine[];
  tracks: Tracks[];
  consumableSlots: number;
  provisionSlots: number;
  equipmentPreset: string;
  combatRoles?: CombatRole[];
  price?: { type: 'credits' | 'gold'; value: number };
}

export interface TankSummary {
  id: number;
  name: string;
  nation: Nation;
  tier: number;
  class: TankClass;
  type: TankType;
}

export type EquipmentEffectValue = number | Record<string, number>;

export interface Equipment {
  id: number;
  name: string;
  description: string;
  effects?: Record<string, EquipmentEffectValue>;
}

export interface Consumable {
  id: number;
  name: string;
  description: string;
  cooldown: number;
  duration?: number;
  effects?: Record<string, EquipmentEffectValue>;
}

export interface Provision {
  id: number;
  name: string;
  description: string;
  crewBonus?: number;
  effects?: Record<string, EquipmentEffectValue>;
}

export interface CrewSkill {
  id: string;
  name: string;
  description: string;
  tankClasses: TankClass[];
}

export interface MapSpawnPoint {
  respawnNumber: number;
  points: number[][];
}

export type TerrainType = 'bush' | 'tree' | 'building' | 'rock' | 'wall' | 'bridge' | 'water' | 'road' | 'elevation' | 'capture_point' | 'spawn' | 'decoration' | 'other';

export interface MapEntity {
  name: string;
  position: [number, number, number];
  type: TerrainType;
}

export interface TerrainSummary {
  bushes: number;
  trees: number;
  buildings: number;
  rocks: number;
  walls: number;
  bridges: number;
  capturePoints: number;
  totalCover: number;
}

export interface MapBounds {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  width: number;
  height: number;
}

export interface GameMap {
  id: number;
  name: string;
  tag: string;
  modes: number[];
  alliesSpawns: MapSpawnPoint[];
  enemiesSpawns: MapSpawnPoint[];
  terrain?: MapEntity[];
  terrainSummary?: TerrainSummary;
  bounds?: MapBounds;
}

export interface CamouflageBonus {
  lightTank: number;
  mediumTank: number;
  heavyTank: number;
  'AT-SPG': number;
}

export interface Camouflage {
  id: number;
  name: string;
  description?: string;
  category: string;
  kind: 'summer' | 'winter' | 'desert' | 'universal';
  nations?: string[];
  invisibilityBonus?: CamouflageBonus;
}
