import type { ReactNode } from 'react';
import Figure from './Figure';
import './figures.css';

type Row = { label: string; value: number; display: string; hot?: boolean; tip?: string };

/** One series, value printed at the end of every bar, so the figure needs no legend or axis. */
export function Bars({ title, note, rows }: { title: string; note?: ReactNode; rows: Row[] }) {
  const max = Math.max(...rows.map(row => row.value));
  return <Figure title={title} note={note}><ul className="fig-bars">{rows.map(row =>
    <li key={row.label} title={row.tip}><span>{row.label}</span>
      <span className="fig-track"><i className={row.hot ? 'hot' : ''} style={{ width: `${row.value / max * 100}%` }} /></span><b>{row.display}</b></li>)}</ul></Figure>;
}

/** Low to high price ranges on one shared rupee scale. */
export function Ranges({ title, note, rows, max }: { title: string; note?: ReactNode; max: number; rows: { label: string; low: number; high: number; hot?: boolean }[] }) {
  return <Figure title={title} note={note}><ul className="fig-bars fig-ranges">{rows.map(row =>
    <li key={row.label}><span>{row.label}</span>
      <span className="fig-track"><i className={row.hot ? 'hot' : ''} style={{ marginLeft: `${row.low / max * 100}%`, width: `${(row.high - row.low) / max * 100}%` }} /></span><b>₹{row.low} to ₹{row.high}</b></li>)}</ul></Figure>;
}

/** Hour-of-day columns. `hot` marks the best hour; every value sits in the table below the plot. */
export function Hours({ title, note, values, hot, unit }: { title: string; note?: ReactNode; values: number[]; hot: number; unit: string }) {
  const max = 12, name = (h: number) => `${h % 12 || 12} ${h < 12 ? 'am' : 'pm'}`;
  return <Figure title={title} note={note}>
    <div className="fig-hours" role="img" aria-label={`${title}. Highest at ${name(hot)}, ${values[hot]} ${unit}.`}>
      {[4, 8, 12].map(tick => <span key={tick} className="fig-grid" style={{ bottom: `${tick / max * 100}%` }}>{tick}</span>)}
      <ol>{values.map((value, h) => <li key={h} data-tip={`${name(h)}: ${value}`}><i className={h === hot ? 'hot' : ''} style={{ height: `${value / max * 100}%` }} />{h === hot && <b style={{ bottom: `${value / max * 100}%` }}>{value}</b>}</li>)}</ol>
    </div>
    <div className="fig-axis" aria-hidden="true">{[0, 6, 12, 18].map(h => <span key={h}>{h === 0 ? 'Midnight' : h === 12 ? 'Noon' : name(h)}</span>)}</div>
    <details className="fig-table"><summary>See every hour</summary><table><thead><tr><th>Hour</th><th>{unit}</th></tr></thead>
      <tbody>{values.map((value, h) => <tr key={h}><td>{name(h)}</td><td>{value}</td></tr>)}</tbody></table></details>
  </Figure>;
}

/** One whole split into named parts. Shares are printed in the legend list, so no block needs its own label. */
export function Split({ title, note, parts }: { title: string; note?: ReactNode; parts: { label: string; share: number; tone: 'hot' | 'mid' | 'low' | 'deep' }[] }) {
  return <Figure title={title} note={note}>
    <div className="fig-split" aria-hidden="true">{parts.map(part => <i key={part.label} className={part.tone} style={{ flexGrow: part.share }} title={`${part.label}: ${part.share}%`} />)}</div>
    <ul className="fig-key">{parts.map(part => <li key={part.label}><i className={part.tone} aria-hidden="true" /><span>{part.label}</span><b>{part.share}%</b></li>)}</ul>
  </Figure>;
}

export function DataTable({ title, note, head, rows }: { title: string; note?: ReactNode; head: string[]; rows: ReactNode[][] }) {
  return <Figure title={title} note={note}><div className="fig-scroll" tabIndex={0} role="group" aria-label={title}><table className="fig-data">
    {head.length > 0 && <thead><tr>{head.map(cell => <th key={cell} scope="col">{cell}</th>)}</tr></thead>}
    <tbody>{rows.map((row, i) => <tr key={i}>{row.map((cell, j) => j ? <td key={j}>{cell}</td> : <th key={j} scope="row">{cell}</th>)}</tr>)}</tbody>
  </table></div></Figure>;
}

/** Steps that happen in order. A row on wide screens, a list on phones. */
export function Flow({ title, note, steps }: { title: string; note?: ReactNode; steps: [string, string][] }) {
  return <Figure title={title} note={note}><ol className="fig-flow">{steps.map(([name, detail]) => <li key={name}><b>{name}</b><span>{detail}</span></li>)}</ol></Figure>;
}
