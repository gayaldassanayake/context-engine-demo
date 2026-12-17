"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RagBaseline = RagBaseline;
exports.ChunkCannotTell = ChunkCannotTell;
exports.ToolsNoRelationships = ToolsNoRelationships;
exports.ContextChain = ContextChain;
exports.TwoRuns = TwoRuns;
exports.ContextGap = ContextGap;
var react_1 = require("react");
var clsx_1 = require("clsx");
var styles_module_css_1 = require("./styles.module.css");
function Tick(_a) {
    var mark = _a.mark;
    return (<span className={(0, clsx_1.default)(styles_module_css_1.default.tick, styles_module_css_1.default[mark])}>
      <span aria-hidden="true">{mark === 'right' ? '✓' : '✕'}</span>
      <span className="visually-hidden">{mark === 'right' ? 'correct:' : 'wrong:'}</span>
    </span>);
}
function Asks(_a) {
    var who = _a.who, question = _a.question;
    return (<div className={styles_module_css_1.default.asks}>
      <span className={styles_module_css_1.default.who}>{who}</span>
      <span className={styles_module_css_1.default.questionText}>“{question}”</span>
    </div>);
}
function Caption(_a) {
    var lead = _a.lead, children = _a.children;
    return (<figcaption className={styles_module_css_1.default.caption}>
      <span className={styles_module_css_1.default.captionLead}>{lead}</span> {children}
    </figcaption>);
}
function describe(steps) {
    return steps
        .map(function (step, i) {
        var _a;
        var edge = (_a = steps[i - 1]) === null || _a === void 0 ? void 0 : _a.edge;
        return i === 0 ? step.title : "then".concat(edge ? " (".concat(edge, ")") : '', " ").concat(step.title);
    })
        .join(', ');
}
function Pipe(_a) {
    var label = _a.label, steps = _a.steps;
    return (<>
      <p className="visually-hidden">{"".concat(label, ": ").concat(describe(steps), ".")}</p>
      <ol className={styles_module_css_1.default.pipe} aria-hidden="true">
      {steps.map(function (step, i) { return (<react_1.default.Fragment key={step.title}>
          <li className={(0, clsx_1.default)(styles_module_css_1.default.pipeNode, step.strong && styles_module_css_1.default.pipeStrong)}>{step.title}</li>
          {i < steps.length - 1 && (<li className={styles_module_css_1.default.pipeEdge} aria-hidden="true">
              {step.edge && <span className={styles_module_css_1.default.pipeLabel}>{step.edge}</span>}
              <span className={styles_module_css_1.default.pipeArrow}/>
            </li>)}
        </react_1.default.Fragment>); })}
      </ol>
    </>);
}
function RagBaseline() {
    return (<figure className={styles_module_css_1.default.figure}>
      <div className={styles_module_css_1.default.eyebrow}>Ahead of time</div>
      <Pipe label="Ahead of time" steps={[
            { title: 'Documents', edge: 'chunk' },
            { title: 'Chunks', edge: 'embed' },
            { title: 'Vector index' },
        ]}/>
      <div className={(0, clsx_1.default)(styles_module_css_1.default.eyebrow, styles_module_css_1.default.gap)}>At query time</div>
      <Pipe label="At query time" steps={[
            { title: 'Question', edge: 'embed, search the index' },
            { title: 'Relevant chunks' },
            { title: 'Question + chunks' },
            { title: 'Model' },
            { title: 'Answer', strong: true },
        ]}/>
      <div className={(0, clsx_1.default)(styles_module_css_1.default.trio, styles_module_css_1.default.gap)}>
        <div className={styles_module_css_1.default.card}>
          <div className={styles_module_css_1.default.meta}>Question</div>
          <div className={styles_module_css_1.default.quote}>“What is the laptop allowance for a new joinee?”</div>
        </div>
        <div className={styles_module_css_1.default.card}>
          <div className={styles_module_css_1.default.meta}>Retrieved · Equipment policy v3 · §2</div>
          <div className={styles_module_css_1.default.quote}>“New employees may expense one laptop up to USD 1,500.”</div>
        </div>
        <div className={(0, clsx_1.default)(styles_module_css_1.default.card, styles_module_css_1.default.rightCard)}>
          <div className={styles_module_css_1.default.meta}>
            <Tick mark="right"/> Answer
          </div>
          <div className={styles_module_css_1.default.quote}>“Up to USD 1,500 for one laptop.”</div>
        </div>
      </div>
      <Caption lead="For a bounded question whose answer sits inside the retrieved text, this is enough."/>
    </figure>);
}
function ChunkCannotTell() {
    return (<figure className={styles_module_css_1.default.figure}>
      <Asks who="A contractor asks:" question="Can I claim home-office equipment?"/>
      <div className={styles_module_css_1.default.gapRow}>
        <div className={styles_module_css_1.default.card}>
          <div className={styles_module_css_1.default.meta}>Equipment policy v3 · §4 · Google Drive</div>
          <div className={styles_module_css_1.default.quote}>“Staff may claim home-office equipment up to USD 800 per year.”</div>
          <div className={(0, clsx_1.default)(styles_module_css_1.default.verdict, styles_module_css_1.default.right)}>
            <Tick mark="right"/> Semantically relevant. Correctly retrieved.
          </div>
        </div>
        <div className={styles_module_css_1.default.unknown}>
          <span className={styles_module_css_1.default.unknownLine} aria-hidden="true"/>
          <span className={styles_module_css_1.default.unknownMark} aria-hidden="true">
            ?
          </span>
          <span className={styles_module_css_1.default.unknownLine} aria-hidden="true"/>
          <span className="visually-hidden">no link found</span>
        </div>
        <div className={(0, clsx_1.default)(styles_module_css_1.default.card, styles_module_css_1.default.personCard)}>
          <div className={styles_module_css_1.default.meta}>This person</div>
          <div className={styles_module_css_1.default.personGlyph} aria-hidden="true"/>
        </div>
      </div>
      <div className={styles_module_css_1.default.well}>
        <div className={styles_module_css_1.default.wellTitle}>Does it apply to this person?</div>
        The chunk doesn’t say that the allowance may apply only to employees, or whether this person is one.
      </div>
      <Caption lead="Retrieval works as expected.">The missing piece is often a relationship, not another paragraph.</Caption>
    </figure>);
}
function ToolsNoRelationships() {
    return (<figure className={styles_module_css_1.default.figure}>
      <div className={styles_module_css_1.default.tools}>
        <span className={styles_module_css_1.default.meta}>Tools</span>
        {['get_person', 'search_documents', 'get_approval', 'submit_claim'].map(function (t) { return (<code key={t} className={styles_module_css_1.default.tool}>
            {t}
          </code>); })}
      </div>
      <Asks who="A contractor asks:" question="Can I claim home-office equipment?"/>
      <div className={styles_module_css_1.default.gapRow}>
        <div className={styles_module_css_1.default.card}>
          <code className={styles_module_css_1.default.call}>get_person("PER-3391")</code>
          <div className={styles_module_css_1.default.result}>
            <Tick mark="right"/> → the person · HR system
          </div>
        </div>
        <div className={styles_module_css_1.default.unknown}>
          <span className={styles_module_css_1.default.unknownLine} aria-hidden="true"/>
          <span className={styles_module_css_1.default.unknownMark} aria-hidden="true">
            ?
          </span>
          <span className={styles_module_css_1.default.unknownLine} aria-hidden="true"/>
          <span className="visually-hidden">no link found</span>
        </div>
        <div className={styles_module_css_1.default.card}>
          <code className={styles_module_css_1.default.call}>search_documents("home-office equipment")</code>
          <div className={styles_module_css_1.default.result}>
            <Tick mark="right"/> → Equipment policy v3 · §4 · Google Drive
          </div>
        </div>
      </div>
      <div className={(0, clsx_1.default)(styles_module_css_1.default.well, styles_module_css_1.default.missWell)}>
        <div className={styles_module_css_1.default.wellTitle}>Both calls succeeded.</div>
        <span className={styles_module_css_1.default.wrong}>
          <Tick mark="wrong"/> But neither found the engagement record that decides which policy applies.
        </span>
      </div>
      <Caption lead="The tools work as intended.">The missing piece is what connects the results.</Caption>
    </figure>);
}
var chains = {
    contractor: {
        who: 'A contractor asks:',
        question: 'Can I claim home-office equipment?',
        links: [
            { id: 'PER-3391', kind: 'Person', source: 'HR system' },
            { id: 'ENG-2208', kind: 'Engagement', source: 'HR system' },
            { id: 'contractor, agency-supplied', kind: 'Contract type', source: 'HR system' },
            {
                id: 'Contractor engagement policy · §7',
                kind: 'Governing policy',
                source: 'Google Drive',
                note: (<>
            effective from <span className={styles_module_css_1.default.nowrap}>2026-03-01</span>
          </>),
            },
        ],
    },
    acme: {
        who: 'Sales asks:',
        question: 'Can we offer Acme a 15% renewal discount?',
        links: [
            { id: 'ACC-4471', kind: 'Account · Acme Ltd', source: 'Salesforce' },
            { id: 'OPP-5512', kind: 'Renewal opportunity', source: 'Salesforce' },
            { id: 'MSA-2019', kind: 'Governing agreement', source: 'Google Drive' },
            { id: 'AMEND-2021', kind: 'Changed the discount terms', source: 'Google Drive' },
            { id: 'Discount Policy v5', kind: 'Above 10% requires regional finance approval', source: 'Google Drive' },
            { id: 'APR-88', kind: 'Approval · Pending', source: 'Salesforce' },
        ],
    },
};
function ContextChain(_a) {
    var _b = _a.example, example = _b === void 0 ? 'contractor' : _b;
    var _c = chains[example], who = _c.who, question = _c.question, links = _c.links;
    var across = example === 'contractor';
    return (<figure className={styles_module_css_1.default.figure}>
      <Asks who={who} question={question}/>
      <ol className={(0, clsx_1.default)(styles_module_css_1.default.chain, across ? styles_module_css_1.default.across : styles_module_css_1.default.compact)}>
        {links.map(function (link) {
            return across ? (<li key={link.id} className={styles_module_css_1.default.link}>
              <span className={styles_module_css_1.default.linkMeta}>
                {link.kind} · {link.source}
              </span>
              <span className={styles_module_css_1.default.linkId}>{link.id}</span>
              {link.note && <span className={styles_module_css_1.default.linkNote}>{link.note}</span>}
            </li>) : (<li key={link.id} className={styles_module_css_1.default.link}>
              <span className={styles_module_css_1.default.linkId}>{link.id}</span>
              <span className={styles_module_css_1.default.linkKind}>{link.kind}</span>
              <span className={styles_module_css_1.default.linkMeta}>{link.source}</span>
            </li>);
        })}
      </ol>
      {example === 'contractor' ? (<>
          <div className={styles_module_css_1.default.eyebrow}>No single source holds the answer</div>
          <div className={(0, clsx_1.default)(styles_module_css_1.default.pair, styles_module_css_1.default.tight)}>
            <div className={(0, clsx_1.default)(styles_module_css_1.default.card, styles_module_css_1.default.rightCard)}>
              <div className={styles_module_css_1.default.meta}>
                <Tick mark="right"/> Contractor engagement policy · §7
              </div>
              <div className={styles_module_css_1.default.quote}>“Equipment entitlements do not extend to non-employees.”</div>
            </div>
            <div className={(0, clsx_1.default)(styles_module_css_1.default.card, styles_module_css_1.default.wrongCard)}>
              <div className={styles_module_css_1.default.meta}>
                <Tick mark="wrong"/> What retrieval returned
              </div>
              <div className={styles_module_css_1.default.quote}>Equipment policy v3 · §4</div>
              <div className={(0, clsx_1.default)(styles_module_css_1.default.verdict, styles_module_css_1.default.wrong)}>Not the governing policy for this person.</div>
            </div>
          </div>
          <Caption lead="Records, documents, and the relationships between them, assembled for one question.">
            That is context.
          </Caption>
        </>) : (<>
          <div className={(0, clsx_1.default)(styles_module_css_1.default.card, styles_module_css_1.default.rightCard)}>
            <div className={styles_module_css_1.default.quote}>
              <Tick mark="right"/> The discount cannot yet be offered: approval is pending.
            </div>
          </div>
          <Caption lead="The question named one of these six.">Nothing says when you’ve found the rest.</Caption>
        </>)}
    </figure>);
}
var runRows = [
    {
        step: 'Entity resolution',
        a: (<>
        Recognises the CRM account <span className={styles_module_css_1.default.nowrap}>ACC-4471</span> and the company named in the
        agreement as the same entity
      </>),
        b: 'Searches by account name',
    },
    {
        step: 'References',
        a: 'Finds the agreement, then the amendment',
        b: 'Finds the agreement, misses the amendment',
        mark: true,
    },
    { step: 'Current state', a: 'Checks approval status', b: 'Assumes approval is not required', mark: true },
];
function TwoRuns() {
    return (<figure className={styles_module_css_1.default.figure}>
      <Asks who="Same question, two runs:" question="Can we offer Acme a 15% renewal discount?"/>
      <div className={styles_module_css_1.default.runs} role="table" aria-label="Run A and Run B compared">
        <div className={styles_module_css_1.default.runHead} role="row">
          <span className={styles_module_css_1.default.runCorner} role="columnheader"/>
          <span className={styles_module_css_1.default.runName} role="columnheader">
            Run A
          </span>
          <span className={styles_module_css_1.default.runName} role="columnheader">
            Run B
          </span>
        </div>
        {runRows.map(function (row) { return (<div key={row.step} className={styles_module_css_1.default.runRow} role="row">
            <span className={styles_module_css_1.default.runStep} role="rowheader">
              {row.step}
            </span>
            <span className={styles_module_css_1.default.runCell} role="cell">
              {row.mark && <Tick mark="right"/>} {row.a}
            </span>
            <span className={styles_module_css_1.default.runCell} role="cell">
              {row.mark && <Tick mark="wrong"/>} {row.b}
            </span>
          </div>); })}
        <div className={(0, clsx_1.default)(styles_module_css_1.default.runRow, styles_module_css_1.default.outcome)} role="row">
          <span className={styles_module_css_1.default.runStep} role="rowheader">
            Outcome
          </span>
          <span className={(0, clsx_1.default)(styles_module_css_1.default.runCell, styles_module_css_1.default.rightCard)} role="cell">
            <Tick mark="right"/> Do not offer: approval <span className={styles_module_css_1.default.nowrap}>APR-88</span> is pending
          </span>
          <span className={(0, clsx_1.default)(styles_module_css_1.default.runCell, styles_module_css_1.default.wrongCard)} role="cell">
            <Tick mark="wrong"/> Offer the discount
          </span>
        </div>
      </div>
      <Caption lead="Same question. Same tools. Same permissions. Different answer.">
        Run A did the work correctly, then discarded it.
      </Caption>
    </figure>);
}
var pieces = [
    { system: 'CRM', piece: 'A record', via: 'tool call' },
    { system: 'HR system', piece: 'A record', via: 'tool call' },
    { system: 'Document store', piece: 'A relevant passage', via: 'retrieval' },
    { system: 'ERP', piece: 'A record', via: 'tool call' },
];
function ContextGap() {
    return (<figure className={styles_module_css_1.default.figure}>
      <div className={styles_module_css_1.default.eyebrow}>What the agent can fetch</div>
      <ol className={styles_module_css_1.default.gapBand}>
        {pieces.map(function (p, i) { return (<react_1.default.Fragment key={p.system}>
            <li className={styles_module_css_1.default.gapSystem}>
              <span className={styles_module_css_1.default.meta}>{p.system}</span>
              <span className={styles_module_css_1.default.gapPiece}>
                <Tick mark="right"/> {p.piece}
              </span>
              <span className={styles_module_css_1.default.gapVia}>via {p.via}</span>
            </li>
            {i < pieces.length - 1 && (<li className={styles_module_css_1.default.gapLink} aria-hidden="true">
                <span className={styles_module_css_1.default.unknownLine}/>
                <span className={styles_module_css_1.default.unknownMark}>?</span>
                <span className={styles_module_css_1.default.unknownLine}/>
              </li>)}
          </react_1.default.Fragment>); })}
      </ol>
      <div className={styles_module_css_1.default.gapMissing}>
        <span className={styles_module_css_1.default.unknownMark} aria-hidden="true">
          ?
        </span>
        <span>
          <strong>What it can’t fetch:</strong> the links between them. Who a passage applies to, which agreement
          governs a deal, what changed since.
        </span>
      </div>
    </figure>);
}
