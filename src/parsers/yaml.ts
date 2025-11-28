import { parse } from 'yaml';
import { readDVPLString } from '../dvpl/reader.js';

export async function readYAML<T>(path: string): Promise<T> {
  const content = await readDVPLString(path);
  return parse(content) as T;
}
