declare module 'lz4js' {
  export function decompressBlock(
    source: Uint8Array,
    dest: Uint8Array,
    sIndex: number,
    sLength: number,
    dIndex: number
  ): number;

  export function compressBlock(
    source: Uint8Array,
    dest: Uint8Array,
    sIndex: number,
    sLength: number,
    dHashTable: Uint32Array
  ): number;
}
