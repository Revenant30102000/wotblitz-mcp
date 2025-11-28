import { XMLParser } from 'fast-xml-parser';
import { readDVPLString } from '../dvpl/reader.js';

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '@_',
  textNodeName: '#text',
});

export async function readXML<T>(path: string): Promise<T> {
  const content = await readDVPLString(path);
  return parser.parse(content) as T;
}
