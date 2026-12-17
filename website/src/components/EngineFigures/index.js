"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BenefitGrid = BenefitGrid;
exports.ContextLayerArchitecture = ContextLayerArchitecture;
exports.StatementWithEvidence = StatementWithEvidence;
exports.AgenticQueryFlow = AgenticQueryFlow;
var react_1 = require("react");
var clsx_1 = require("clsx");
var Diagram_1 = require("@site/src/components/Diagram");
var styles_module_css_1 = require("./styles.module.css");
function Icon(_a) {
    var name = _a.name;
    var ink = styles_module_css_1.default.iconInk;
    var acc = styles_module_css_1.default.iconAcc;
    return (<svg className={styles_module_css_1.default.icon} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      {name === 'connect' && (<>
          <rect className={ink} x="3" y="6" width="11" height="8" rx="2"/>
          <rect className={ink} x="3" y="20" width="11" height="8" rx="2"/>
          <rect className={ink} x="3" y="34" width="11" height="8" rx="2"/>
          <path className={(0, clsx_1.default)(ink, styles_module_css_1.default.dash)} d="M14 10h12M14 24h10M14 38h12"/>
          <path className={acc} d="M30 11l10 13-10 13M30 11v26"/>
          <circle className={(0, clsx_1.default)(acc, styles_module_css_1.default.fill)} cx="30" cy="11" r="3.5"/>
          <circle className={(0, clsx_1.default)(acc, styles_module_css_1.default.fill)} cx="41" cy="24" r="3.5"/>
          <circle className={(0, clsx_1.default)(acc, styles_module_css_1.default.fill)} cx="30" cy="37" r="3.5"/>
        </>)}
      {name === 'provenance' && (<>
          <rect className={(0, clsx_1.default)(acc, styles_module_css_1.default.fill)} x="22" y="4" width="22" height="14" rx="3"/>
          <path className={acc} d="M27 9h12M27 13h7"/>
          <path className={(0, clsx_1.default)(ink, styles_module_css_1.default.dash)} d="M24 18l-10 11M36 18v11"/>
          <path className={ink} d="M5 29h10l4 4v11H5z"/>
          <rect className={ink} x="27" y="29" width="17" height="15" rx="2"/>
          <path className={ink} d="M27 34h17M27 39h17"/>
        </>)}
      {name === 'fresh' && (<>
          <path className={acc} d="M38.1 18.9A15 15 0 0 0 9.9 18.9"/>
          <path className={acc} d="M9 14l.9 4.9 3.8-3.2"/>
          <path className={acc} d="M9.9 29.1A15 15 0 0 0 38.1 29.1"/>
          <path className={acc} d="M39 34l-.9-4.9-3.8 3.2"/>
          <rect className={ink} x="19" y="18" width="10" height="12" rx="1.5"/>
        </>)}
      {name === 'access-points' && (<>
          <rect className={(0, clsx_1.default)(acc, styles_module_css_1.default.fill)} x="14" y="19" width="20" height="11" rx="3"/>
          <path className={ink} d="M24 19v-8M18 30l-7 7M30 30l7 7"/>
          <circle className={ink} cx="24" cy="7" r="4"/>
          <rect className={ink} x="3" y="37" width="9" height="8" rx="1.5"/>
          <circle className={ink} cx="41" cy="37.5" r="2.5"/>
          <path className={ink} d="M36 45a5 5 0 0 1 10 0"/>
        </>)}
    </svg>);
}
function BenefitGrid(_a) {
    var items = _a.items;
    return (<div className={styles_module_css_1.default.benefitsWrap}>
      <ul className={styles_module_css_1.default.benefits}>
        {items.map(function (item) { return (<li key={item.title} className={styles_module_css_1.default.benefit}>
            <span className={styles_module_css_1.default.iconTile}>
              <Icon name={item.icon}/>
            </span>
            <span className={styles_module_css_1.default.benefitBody}>
              <span className={styles_module_css_1.default.benefitTitle}>{item.title}</span>
              <span className={styles_module_css_1.default.benefitText}>{item.text}</span>
            </span>
          </li>); })}
      </ul>
    </div>);
}
function Arrow(_a) {
    var label = _a.label;
    return (<div className={(0, clsx_1.default)(styles_module_css_1.default.arrow, label && styles_module_css_1.default.arrowLabelled)} aria-hidden={label ? undefined : true}>
      {label && <span className={styles_module_css_1.default.arrowLabel}>{label}</span>}
      <span className={styles_module_css_1.default.arrowLine}/>
    </div>);
}
function Sep() {
    return <span aria-hidden="true"> ·</span>;
}
function Parts(_a) {
    var parts = _a.parts;
    if (typeof parts === 'string')
        return parts;
    return parts.map(function (part, i) { return (<react_1.default.Fragment key={part}>
      {i > 0 && ' '}
      <span className={styles_module_css_1.default.part}>
        {part}
        {i < parts.length - 1 && <Sep />}
      </span>
    </react_1.default.Fragment>); });
}
var systems = ['Salesforce', 'SAP SuccessFactors', 'Google Drive', 'Google Calendar', 'Relational databases'];
var consumers = [
    { who: 'AI agents', via: 'MCP', code: 'get_context' },
    { who: 'Applications', via: 'REST API', code: 'POST /v1/context' },
    { who: 'People', via: 'UI' },
];
function ContextLayerArchitecture() {
    return (<figure className={styles_module_css_1.default.figure}>
      <div className={styles_module_css_1.default.arch}>
        <div className={styles_module_css_1.default.archCol} role="group" aria-label="Your systems">
          <div className={styles_module_css_1.default.eyebrow}>Your systems</div>
          <ul className={styles_module_css_1.default.systems}>
            {systems.map(function (s) { return (<li key={s} className={styles_module_css_1.default.system}>
                {s}
              </li>); })}
            <li className={(0, clsx_1.default)(styles_module_css_1.default.system, styles_module_css_1.default.more)}>and others</li>
          </ul>
        </div>
        <div className={styles_module_css_1.default.sources}>
          <span className={styles_module_css_1.default.sourcesName}>Sources</span>
          <span className={styles_module_css_1.default.sourcesText}>send records and changes</span>
          <span className={styles_module_css_1.default.arrowLine} aria-hidden="true"/>
        </div>
        <div className={styles_module_css_1.default.engine} role="group" aria-label="The Context Engine">
          <div className={styles_module_css_1.default.engineName}>Context Engine</div>
          <div className={styles_module_css_1.default.engineSub}>One shared context layer for the organisation</div>
          <ul className={styles_module_css_1.default.engineParts}>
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
        <Arrow label="context with evidence"/>
        <div className={styles_module_css_1.default.archCol} role="group" aria-label="Who uses it">
          <div className={styles_module_css_1.default.eyebrow}>Who uses it</div>
          <ul className={styles_module_css_1.default.consumers}>
            {consumers.map(function (c) { return (<li key={c.who} className={styles_module_css_1.default.consumer}>
                <span className={styles_module_css_1.default.consumerWho}>{c.who}</span>
                <span className={styles_module_css_1.default.consumerVia}>
                  <span>{c.via}</span>
                  {c.code && (<>
                      {' '}
                      <code>{c.code}</code>
                    </>)}
                </span>
              </li>); })}
          </ul>
        </div>
      </div>
      <figcaption className={styles_module_css_1.default.caption}>
        <span className={styles_module_css_1.default.captionLead}>One layer between your systems and everything that needs context.</span>{' '}
        Agents, applications and people all ask the same graph.
      </figcaption>
    </figure>);
}
var examples = [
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
function StatementWithEvidence() {
    return (<figure className={styles_module_css_1.default.figure}>
      <div className={styles_module_css_1.default.statements}>
        {examples.map(function (_a) {
            var subject = _a.subject, relation = _a.relation, object = _a.object, evidence = _a.evidence;
            return (<div key={subject} className={styles_module_css_1.default.statementBlock}>
            <div className={styles_module_css_1.default.eyebrow}>{evidence.kind}</div>
            <Diagram_1.Statement subject={subject} relation={relation} object={object}/>
            <div className={styles_module_css_1.default.evidenceLink} aria-hidden="true">
              <span className={styles_module_css_1.default.evidenceLine}/>
              <span className={styles_module_css_1.default.evidenceTag}>evidence</span>
            </div>
            <dl className={styles_module_css_1.default.evidence}>
              <div className={styles_module_css_1.default.evidenceMain}>
                <dt>{evidence.label}</dt>
                <dd>
                  <Parts parts={evidence.content}/>
                </dd>
              </div>
              <div>
                <dt>Source</dt>
                <dd>{evidence.source}</dd>
              </div>
              <div>
                <dt>Record</dt>
                <dd>
                  <Parts parts={evidence.record}/>
                </dd>
              </div>
              <div>
                <dt>Version</dt>
                <dd>{evidence.version}</dd>
              </div>
            </dl>
          </div>);
        })}
      </div>
      <figcaption className={styles_module_css_1.default.caption}>
        <span className={styles_module_css_1.default.captionLead}>Every statement keeps what it was taken from.</span> Follow any answer back
        to the passage or row, the source, the record and its version.
      </figcaption>
    </figure>);
}
var tools = [
    {
        title: 'Search the graph',
        text: 'Find entities and statements close in meaning to the question',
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
function AgenticQueryFlow() {
    return (<figure className={styles_module_css_1.default.figure}>
      <div className={styles_module_css_1.default.query}>
        <div className={styles_module_css_1.default.question}>Question</div>
        <Arrow />
        <div className={styles_module_css_1.default.loop} role="group" aria-label="The agent explores the graph">
          <div className={styles_module_css_1.default.loopHead}>An agent explores the graph with tools</div>
          <ol className={styles_module_css_1.default.tools}>
            {tools.map(function (t) { return (<li key={t.title} className={styles_module_css_1.default.toolStep}>
                <strong>{t.title}</strong>
                <span>{t.text}</span>
              </li>); })}
          </ol>
          <div className={styles_module_css_1.default.decision}>
            <span className={styles_module_css_1.default.decisionAsk}>Enough to answer?</span>
            <span className={styles_module_css_1.default.decisionNo}>
              <svg className={styles_module_css_1.default.again} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                <path d="M13 8a5 5 0 1 1-1.5-3.55M13 2.5v2.5h-2.5"/>
              </svg>
              No: keep exploring
            </span>
          </div>
        </div>
        <Arrow label="Yes"/>
        <div className={styles_module_css_1.default.result}>
          <strong>Statements with their evidence</strong>
          <span>and, if asked, an answer written only from them</span>
        </div>
      </div>
      <div className={styles_module_css_1.default.trace}>
        <span className={styles_module_css_1.default.traceName}>Trace kept</span>
        <span>Every query keeps a record of what it used.</span>
      </div>
      <figcaption className={styles_module_css_1.default.caption}>
        <span className={styles_module_css_1.default.captionLead}>The agent decides what to look at next,</span> and stops when the
        statements it has found answer the question.
      </figcaption>
    </figure>);
}
