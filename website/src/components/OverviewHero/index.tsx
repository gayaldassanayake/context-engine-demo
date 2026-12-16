import React, {type ReactNode} from 'react';

import styles from './styles.module.css';

const ROW = 84;
const order = {x: 50, label: 'Order 4521', source: 'SAP'};
const acme = {x: 190, label: 'Acme Corp'};
const jane = {x: 330, label: 'Jane Ortiz', source: 'Salesforce'};

const faint: [number, number][] = [
  [20, 30],
  [92, 34],
  [290, 34],
  [362, 30],
];

const faintEdges: [[number, number], [number, number]][] = [
  [faint[0], [order.x, ROW]],
  [faint[1], [order.x, ROW]],
  [faint[2], [jane.x, ROW]],
  [faint[3], [jane.x, ROW]],
];

function Graph(): ReactNode {
  return (
    <svg className={styles.graph} viewBox="0 0 380 148" aria-hidden="true" focusable="false">
      {faintEdges.map(([[x1, y1], [x2, y2]]) => (
        <line key={`${x1}-${y1}-${x2}`} className={styles.edge} x1={x1} y1={y1} x2={x2} y2={y2} />
      ))}
      <line className={styles.pathEdge} x1={order.x} y1={ROW} x2={jane.x} y2={ROW} />

      <g className={styles.mergeIn}>
        <line x1={142} y1={24} x2={180} y2={72} />
        <line x1={238} y1={24} x2={200} y2={72} />
      </g>
      <g className={styles.recordTag}>
        <rect x={98} y={3} width={88} height={22} rx={11} />
        <text x={142} y={18.5}>SAP</text>
      </g>
      <g className={styles.recordTag}>
        <rect x={194} y={3} width={88} height={22} rx={11} />
        <text x={238} y={18.5}>Salesforce</text>
      </g>

      {faint.map(([x, y]) => (
        <circle key={`${x}-${y}`} className={styles.faint} cx={x} cy={y} r={5} />
      ))}

      <text className={styles.edgeLabel} x={(order.x + acme.x) / 2 - 4} y={ROW - 9}>
        for
      </text>
      <text className={styles.edgeLabel} x={(acme.x + jane.x) / 2 + 2} y={ROW - 9}>
        account manager
      </text>

      <circle className={styles.pathNode} cx={order.x} cy={ROW} r={8} />
      <circle className={styles.pathNode} cx={jane.x} cy={ROW} r={8} />
      <circle className={styles.mergeRing} cx={acme.x} cy={ROW} r={14} />
      <circle className={styles.hub} cx={acme.x} cy={ROW} r={8.5} />

      {[order, acme, jane].map((n) => (
        <text key={n.label} className={styles.nodeLabel} x={n.x} y={ROW + 34} textAnchor="middle">
          {n.label}
        </text>
      ))}
      {[order, jane].map((n) => (
        <text key={n.source} className={styles.nodeSource} x={n.x} y={ROW + 51} textAnchor="middle">
          {n.source}
        </text>
      ))}
    </svg>
  );
}

function Arrow(): ReactNode {
  return <span className={styles.arrow} aria-hidden="true" />;
}

export default function OverviewHero(): ReactNode {
  return (
    <figure
      className={styles.hero}
      role="img"
      aria-label="An agent asks who to call about late order 4521. The order is in SAP and is for Acme Corp. Acme Corp appears in both SAP and Salesforce, and the engine treats them as one company. The engine follows Acme to its account manager in Salesforce, Jane Ortiz. The agent gets back the answer, Jane Ortiz, and where it came from: the Acme account in Salesforce.">
      <div className={styles.ask}>
        <div className={styles.eyebrow}>An agent asks</div>
        <div className={styles.bubble}>Who do I call about late order 4521?</div>
      </div>
      <Arrow />
      <div className={styles.engine}>
        <div className={styles.engineName}>Choreo Context Engine</div>
        <Graph />
      </div>
      <Arrow />
      <div className={styles.answer}>
        <div className={styles.eyebrow}>Answer</div>
        <div className={styles.card}>
          <div className={styles.subject}>Jane Ortiz</div>
          <div className={styles.stmt}>Acme&apos;s account manager</div>
          <div className={styles.source}>Source: the Acme account in Salesforce</div>
        </div>
      </div>
    </figure>
  );
}
