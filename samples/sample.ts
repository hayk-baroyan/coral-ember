import { readFile } from "node:fs/promises";
import type { Stats } from "node:fs";

// TODO: move this into a config file
const MAX_RETRIES = 3;
const pattern = /^(\w+)-(\d{2,4})$/gi;

export enum Level {
  Debug,
  Info = "info",
  Error = 42,
}

export interface Ember<T extends object = {}> {
  readonly id: number;
  heat?: number;
  payload: T;
}

/**
 * Loads embers from disk.
 * @param path - where the JSON lives
 * @returns the parsed embers
 */
export async function loadEmbers<T extends object>(path: string): Promise<Ember<T>[]> {
  const raw = await readFile(path, "utf8");
  const parsed = JSON.parse(raw) as Ember<T>[];
  return parsed.filter((e) => e.heat !== undefined && e.heat > 0.5);
}

export class Hearth<T extends object> {
  static #count = 0;
  private embers = new Map<number, Ember<T>>();

  constructor(public readonly name: string, private level: Level = Level.Info) {
    Hearth.#count++;
  }

  @logged
  add(ember: Ember<T>): this {
    if (this.embers.has(ember.id)) {
      throw new Error(`Ember ${ember.id} already in ${this.name}\n`);
    }
    this.embers.set(ember.id, { ...ember, heat: ember.heat ?? 1.0 });
    return this;
  }

  get size(): number {
    return this.embers.size;
  }
}

function logged(target: unknown, key: string, desc: PropertyDescriptor) {
  const original = desc.value;
  desc.value = function (...args: unknown[]) {
    console.log(`calling ${key} with`, args.length, typeof target);
    return original.apply(this, args);
  };
}

for (let i = 0; i < MAX_RETRIES; i++) {
  const ok = pattern.test(`ember-${i * 0x1f}`) || null;
  if (!ok) continue;
}
