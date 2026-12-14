import React, {type ReactNode} from 'react';
import clsx from 'clsx';

import {Statement} from '@site/src/components/Diagram';
import styles from './styles.module.css';

type IconName = 'connect' | 'evolve' | 'provenance' | 'fresh' | 'access-points';

function Icon({name}: {name: IconName}): ReactNode {
  const ink = styles.iconInk;
  const acc = styles.iconAcc;
  return (
    <svg className={styles.icon} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      {name === 'connect' && (
        <>
          <rect className={ink} x="3" y="6" width="11" height="8" rx="2" />
          <rect className={ink} x="3" y="20" width="11" height="8" rx="2" />
          <rect className={ink} x="3" y="34" width="11" height="8" rx="2" />
          <path className={clsx(ink, styles.dash)} d="M14 10h12M14 24h10M14 38h12" />
          <path className={acc} d="M30 11l10 13-10 13M30 11v26" />
          <circle className={clsx(acc, styles.fill)} cx="30" cy="11" r="3.5" />
          <circle className={clsx(acc, styles.fill)} cx="41" cy="24" r="3.5" />
          <circle className={clsx(acc, styles.fill)} cx="30" cy="37" r="3.5" />
        </>
      )}
      {name === 'evolve' && (
        <>
          <path className={acc} d="M10 36l12-16 14 10" />
          <path className={clsx(acc, styles.dash)} d="M22 20l16-11" />
          <circle className={clsx(acc, styles.fill)} cx="10" cy="36" r="3.5" />
          <circle className={clsx(acc, styles.fill)} cx="22" cy="20" r="3.5" />
          <circle className={clsx(acc, styles.fill)} cx="36" cy="30" r="3.5" />
          <circle className={clsx(acc, styles.dash)} cx="40" cy="8" r="3.5" />
          <path className={ink} d="M6 44h36" />
        </>
      )}
      {name === 'provenance' && (
        <>
          <rect className={clsx(acc, styles.fill)} x="22" y="4" width="22" height="14" rx="3" />
          <path className={acc} d="M27 9h12M27 13h7" />
          <path className={clsx(ink, styles.dash)} d="M24 18l-10 11M36 18v11" />
          <path className={ink} d="M5 29h10l4 4v11H5z" />
          <rect className={ink} x="27" y="29" width="17" height="15" rx="2" />
          <path className={ink} d="M27 34h17M27 39h17" />
        </>
      )}
      {name === 'fresh' && (
        <>
          <path className={acc} d="M38.1 18.9A15 15 0 0 0 9.9 18.9" />
          <path className={acc} d="M9 14l.9 4.9 3.8-3.2" />
          <path className={acc} d="M9.9 29.1A15 15 0 0 0 38.1 29.1" />
          <path className={acc} d="M39 34l-.9-4.9-3.8 3.2" />
          <rect className={ink} x="19" y="18" width="10" height="12" rx="1.5" />
        </>
      )}
      {name === 'access-points' && (
        <>
          <rect className={clsx(acc, styles.fill)} x="14" y="19" width="20" height="11" rx="3" />
          <path className={ink} d="M24 19v-8M18 30l-7 7M30 30l7 7" />
          <circle className={ink} cx="24" cy="7" r="4" />
          <rect className={ink} x="3" y="37" width="9" height="8" rx="1.5" />
          <circle className={ink} cx="41" cy="37.5" r="2.5" />
          <path className={ink} d="M36 45a5 5 0 0 1 10 0" />
        </>
      )}
    </svg>
  );
}

type Benefit = {icon: IconName; title: string; text: string};

export function BenefitGrid({items}: {items: Benefit[]}): ReactNode {
  return (
    <div className={styles.benefitsWrap}>
      <ul className={styles.benefits}>
        {items.map((item) => (
          <li key={item.title} className={styles.benefit}>
            <span className={styles.iconTile}>
              <Icon name={item.icon} />
            </span>
            <span className={styles.benefitBody}>
              <span className={styles.benefitTitle}>{item.title}</span>
              <span className={styles.benefitText}>{item.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Arrow({label}: {label?: string}): ReactNode {
  return (
    <div className={clsx(styles.arrow, label && styles.arrowLabelled)} aria-hidden={label ? undefined : true}>
      {label && <span className={styles.arrowLabel}>{label}</span>}
      <span className={styles.arrowLine} />
    </div>
  );
}

function Sep(): ReactNode {
  return <span aria-hidden="true"> ·</span>;
}

function Parts({parts}: {parts: string | string[]}): ReactNode {
  if (typeof parts === 'string') return parts;
  return parts.map((part, i) => (
    <React.Fragment key={part}>
      {i > 0 && ' '}
      <span className={styles.part}>
        {part}
        {i < parts.length - 1 && <Sep />}
      </span>
    </React.Fragment>
  ));
}

const systems = ['Salesforce', 'Google Drive', 'Google Calendar', 'PostgreSQL', 'MySQL', 'Microsoft SQL Server'];

const consumers = [
  {who: 'AI agents', via: 'MCP', code: 'get_context'},
  {who: 'Applications', via: 'REST API', code: 'POST /v1/context'},
  {who: 'People', via: 'UI'},
];

export function ContextLayerArchitecture(): ReactNode {
  return (
    <figure className={styles.figure}>
      <div className={styles.arch}>
        <div className={styles.archCol} role="group" aria-label="Your systems">
          <div className={styles.eyebrow}>Your systems</div>
          <ul className={styles.systems}>
            {systems.map((s) => (
              <li key={s} className={styles.system}>
                {s}
              </li>
            ))}
            <li className={clsx(styles.system, styles.more)}>and others</li>
          </ul>
        </div>
        <div className={styles.sources}>
          <span className={styles.sourcesName}>Sources</span>
          <span className={styles.sourcesText}>send records and changes</span>
          <span className={styles.arrowLine} aria-hidden="true" />
        </div>
        <div className={styles.engine} role="group" aria-label="The Context Engine">
          <div className={styles.engineName}>Context Engine</div>
          <div className={styles.engineSub}>One shared context layer for the organisation</div>
          <ul className={styles.engineParts}>
            <li>
              <strong>Context graph</strong>
              <span>Entities, relationships, and statements with their evidence</span>
            </li>
            <li>
              <strong>Agentic queries</strong>
              <span>An agent explores the graph for each question</span>
            </li>
            <li>
              <strong>Access</strong>
              <span>Each query sees only what the caller may read</span>
            </li>
          </ul>
        </div>
        <Arrow label="context with evidence" />
        <div className={styles.archCol} role="group" aria-label="Who uses it">
          <div className={styles.eyebrow}>Who uses it</div>
          <ul className={styles.consumers}>
            {consumers.map((c) => (
              <li key={c.who} className={styles.consumer}>
                <span className={styles.consumerWho}>{c.who}</span>
                <span className={styles.consumerVia}>
                  <span>{c.via}</span>
                  {c.code && (
                    <>
                      {' '}
                      <code>{c.code}</code>
                    </>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <figcaption className={styles.caption}>
        <span className={styles.captionLead}>One layer between your systems and everything that needs context.</span>{' '}
        Agents, applications and people all ask the same graph.
      </figcaption>
    </figure>
  );
}

type Evidence = {
  kind: string;
  label: string;
  content: string | string[];
  source: string;
  record: string | string[];
  version: string;
};

const examples: {
  subject: string;
  relation: string;
  object: string;
  evidence: Evidence;
}[] = [
  {
    subject: 'Contractor engagement policy',
    relation: 'applies to',
    object: 'agency-supplied contractors',
    evidence: {
      kind: 'From a document',
      label: 'Passage',
      content: '“This policy applies to all agency-supplied contractors.”',
      source: 'Google Drive',
      record: ['Contractor engagement policy', '§7'],
      version: 'v4',
    },
  },
  {
    subject: 'PER-3391',
    relation: 'has engagement',
    object: 'ENG-2208',
    evidence: {
      kind: 'From a record',
      label: 'Row',
      content: ['engagement_id: ENG-2208', 'person_id: PER-3391', 'contract_type: contractor, agency-supplied'],
      source: 'HR system',
      record: ['engagements', 'row ENG-2208'],
      version: 'v2',
    },
  },
];

export function StatementWithEvidence(): ReactNode {
  return (
    <figure className={styles.figure}>
      <div className={styles.statements}>
        {examples.map(({subject, relation, object, evidence}) => (
          <div key={subject} className={styles.statementBlock}>
            <div className={styles.eyebrow}>{evidence.kind}</div>
            <Statement subject={subject} relation={relation} object={object} />
            <div className={styles.evidenceLink} aria-hidden="true">
              <span className={styles.evidenceLine} />
              <span className={styles.evidenceTag}>evidence</span>
            </div>
            <dl className={styles.evidence}>
              <div className={styles.evidenceMain}>
                <dt>{evidence.label}</dt>
                <dd>
                  <Parts parts={evidence.content} />
                </dd>
              </div>
              <div>
                <dt>Source</dt>
                <dd>{evidence.source}</dd>
              </div>
              <div>
                <dt>Record</dt>
                <dd>
                  <Parts parts={evidence.record} />
                </dd>
              </div>
              <div>
                <dt>Version</dt>
                <dd>{evidence.version}</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>
      <figcaption className={styles.caption}>
        <span className={styles.captionLead}>Every statement keeps what it was taken from.</span> Follow any answer back
        to the passage or row, the source, the record and its version.
      </figcaption>
    </figure>
  );
}

const tools = [
  {
    title: 'Search the graph',
    text: 'Find entities and statements that match the question',
  },
  {
    title: 'Follow relationships',
    text: 'Move to the entities connected to them',
  },
  {
    title: 'Read the evidence',
    text: 'Check the passages and rows behind the statements',
  },
];

export function AgenticQueryFlow(): ReactNode {
  return (
    <figure className={styles.figure}>
      <div className={styles.query}>
        <div className={styles.question}>Question</div>
        <Arrow />
        <div className={styles.loop} role="group" aria-label="The agent explores the graph">
          <div className={styles.loopHead}>An agent explores the graph with tools</div>
          <ol className={styles.tools}>
            {tools.map((t) => (
              <li key={t.title} className={styles.toolStep}>
                <strong>{t.title}</strong>
                <span>{t.text}</span>
              </li>
            ))}
          </ol>
          <div className={styles.decision}>
            <span className={styles.decisionAsk}>Enough to answer?</span>
            <span className={styles.decisionNo}>
              <svg className={styles.again} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                <path d="M13 8a5 5 0 1 1-1.5-3.55M13 2.5v2.5h-2.5" />
              </svg>
              No: keep exploring
            </span>
          </div>
        </div>
        <Arrow label="Yes" />
        <div className={styles.result}>
          <strong>Statements with their evidence</strong>
          <span>and, if asked, an answer written only from them</span>
        </div>
      </div>
      <div className={styles.trace}>
        <span className={styles.traceName}>Trace kept</span>
        <span>Every query keeps a record of what it used.</span>
      </div>
      <figcaption className={styles.caption}>
        <span className={styles.captionLead}>The agent decides what to look at next,</span> and stops when the
        statements it has found answer the question.
      </figcaption>
    </figure>
  );
}
