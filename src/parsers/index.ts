import type { Config } from '../config.js';
import { loadStrings } from './strings.js';
import { loadTanks } from './tanks.js';
import { loadEquipment, loadConsumables, loadProvisions } from './equipment.js';
import { loadMaps } from './maps.js';
import { loadCrewSkills } from './crew.js';
import { loadCamouflages } from './camouflages.js';
import { initMapImages } from '../images/maps.js';

export async function loadAllData(config: Config): Promise<void> {
  console.error('Loading game data...');

  await loadStrings(config.paths.strings);
  console.error('  Strings loaded');

  await loadTanks(config);
  console.error('  Tanks loaded');

  await loadEquipment(config);
  console.error('  Equipment loaded');

  await loadConsumables(config);
  console.error('  Consumables loaded');

  await loadProvisions(config);
  console.error('  Provisions loaded');

  await loadMaps(config);
  console.error('  Maps loaded');

  initMapImages(config);
  console.error('  Map images initialized');

  await loadCrewSkills(config.paths.vehicles);
  console.error('  Crew skills loaded');

  await loadCamouflages(config);
  console.error('  Camouflages loaded');

  console.error('Game data loaded successfully');
}

export * from './tanks.js';
export * from './equipment.js';
export * from './maps.js';
export * from './strings.js';
export * from './crew.js';
export * from './camouflages.js';
