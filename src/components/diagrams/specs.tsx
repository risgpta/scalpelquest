import type { ReactElement } from 'react';
import { Bars, Flow, Table, Tiles, Timeline } from './kit';
import type { BarItem, FBox, FRow, Tile, TItem, Tone } from './kit';

export interface Entry {
  title: string;
  render: () => ReactElement;
}

/** Box shorthand: b('text', 'good', 'subtitle') */
export const b = (t: string, tone?: Tone, s?: string): FBox => ({ t, tone, s });
/** Row shorthand */
export const r = (...boxes: FBox[]): FRow => ({ boxes });
export const rl = (labels: string[], ...boxes: FBox[]): FRow => ({ boxes, labels });
export const re = (edges: [number, number][], ...boxes: FBox[]): FRow => ({ boxes, edges });

export const flow = (title: string, rows: FRow[]): Entry => ({ title, render: () => <Flow label={title} rows={rows} /> });

export const tbl = (
  title: string,
  cols: string[],
  widths: number[],
  rows: string[][],
  opts: { hi?: number; hiCol?: number; note?: string } = {},
): Entry => ({ title, render: () => <Table label={title} spec={{ cols, widths, rows, ...opts }} /> });

export const tiles = (title: string, items: Tile[], cols = 3): Entry => ({
  title,
  render: () => <Tiles label={title} tiles={items} cols={cols} />,
});
export const t = (big: string, small: string, tone?: Tone): Tile => ({ big, small, tone });

export const tl = (title: string, items: TItem[]): Entry => ({ title, render: () => <Timeline label={title} items={items} /> });

export const bars = (title: string, heading: string, items: BarItem[]): Entry => ({
  title,
  render: () => <Bars label={title} title={heading} items={items} />,
});
