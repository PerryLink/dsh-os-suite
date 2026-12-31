import { defineTool } from '@deepseek-ai/dsh-tools'
import { isFiberLive } from '@perrylink/dsh-core/runtime/lifecycle'
import { EvalError, createEvalStore } from './core.js'
import { readLiveSession } from './live.js'
import { readSessionFile, summarizeSession, summarizeTrajectory } from './session.js'
import { createWatcher } from './watch.js'

export const name = 'dsh-os-eval'
export const inject = ['tools']

const renderJson = (_args, value) => [{ type: 'text', text: JSON.stringify(value) }]

const runSchema = {
  type: 'object',
  additionalProperties: false,
  properties: {
    caseId: { type: 'string', required: true },
    output: { type: 'json' },
    steps: { type: 'number', required: true },
    tokens: { type: 'number', required: true },
    latencyMs: { type: 'number', required: true },
    status: { type: 'string', required: true, enum: ['PASS', 'FAIL'] },
    reasons: { type: 'array', required: true, items: { type: 'string' } },
  },
}

const baselineSchema = {
  type: 'object',
  additionalProperties: false,
  properties: {
    caseId: { type: 'string' },
    passRate: { type: 'number', required: true },
    p50Tokens: { type: 'number', required: true },
  },
}

const comparisonSchema = {
  type: 'object',
  additionalProperties: false,
  properties: {
    caseId: { type: 'string', required: true },
    baseline: baselineSchema,
    run: { oneOf: [runSchema, { type: 'null' }], required: true },
    passRate: { oneOf: [{ type: 'number' }, { type: 'null' }], required: true },
    baselinePassRate: { type: 'number', required: true },
    passRateDelta: { oneOf: [{ type: 'number' }, { type: 'null' }], required: true },
    tokens: { oneOf: [{ type: 'number' }, { type: 'null' }], required: true },
    baselineP50Tokens: { type: 'number', required: true },
    tokenRegression: { oneOf: [{ type: 'number' }, { type: 'null' }], required: true },
  },
}

const trajectorySummarySchema = {
  type: 'object',
  additionalProperties: false,
  properties: {
    sessionId: { oneOf: [{ type: 'string' }, { type: 'null' }], required: true },
    turns: { type: 'number', required: true },
    messages: { type: 'number', required: true },
    steps: { type: 'number', required: true },
    tokens: { type: 'number', required: true },
    latencyMs: { type: 'number', required: true },
    paired: { type: 'number', required: true },
    toolErrors: { type: 'number', required: true },
    tools: { type: 'array', required: true, items: { type: 'string' } },
  },
}

const evalRunOutputSchema = {
  type: 'object',
  additionalProperties: false,
  properties: {
    run: runSchema,
    comparison: { oneOf: [comparisonSchema, { type: 'null' }], required: true },
    trajectory: { oneOf: [trajectorySummarySchema, { type: 'null' }], required: true },
    source: { oneOf: [{ type: 'string', enum: ['live', 'file'] }, { type: 'null' }], required: true },
  },
}

const watcherRowSchema = {
  type: 'object',
  additionalProperties: false,
  properties: {
    sessionId: { type: 'string', required: true },
    attached: { type: 'boolean', required: true },
    events: { type: 'integer', required: true },
    steps: { type: 'integer', required: true },
    paired: { type: 'integer', required: true },
    toolErrors: { type: 'integer', required: true },
    tools: { type: 'array', required: true, items: { type: 'string' } },
  },
}

const evalWatchOutputSchema = {
  type: 'object',
  additionalProperties: false,
  properties: {
    action: { type: 'string', required: true, enum: ['attach', 'status', 'detach'] },
    watchers: { type: 'array', required: true, items: watcherRowSchema },
  },
}

const evalGateOutputSchema = {
  type: 'object',
  additionalProperties: false,
  properties: {
    verdict: { type: 'string', required: true, enum: ['PASS', 'WARN', 'FAIL'] },
    reasons: { type: 'array', required: true, items: { type: 'string' } },
    failed: { type: 'array', required: true, items: { type: 'string' } },
    warned: { type: 'array', required: true, items: { type: 'string' } },
    failRatio: { type: 'number', required: true },
    evaluated: { type: 'integer', required: true },
  },
}

const reportCaseSchema = {
  type: 'object',
  additionalProperties: false,
  properties: {
    caseId: { type: 'string', required: true },
    name: { type: 'string', required: true },
    tags: { type: 'array', required: true, items: { type: 'string' } },
    status: { type: 'string', required: true, enum: ['PASS', 'FAIL', 'NOT_RUN'] },
    steps: { oneOf: [{ type: 'number' }, { type: 'null' }], required: true },
    tokens: { oneOf: [{ type: 'number' }, { type: 'null' }], required: true },
    latencyMs: { oneOf: [{ type: 'number' }, { type: 'null' }], required: true },
    reasons: { type: 'array', required: true, items: { type: 'string' } },
    baseline: { oneOf: [baselineSchema, { type: 'null' }], required: true },
    tokenRegression: { oneOf: [{ type: 'number' }, { type: 'null' }], required: true },
    source: { oneOf: [{ type: 'string', enum: ['live', 'file'] }, { type: 'null' }], required: true },
    trajectory: { oneOf: [trajectorySummarySchema, { type: 'null' }], required: true },
  },
}

const evalReportOutputSchema = {
  type: 'object',
  additionalProperties: false,
  properties: {
    total: { type: 'integer', required: true },
    runCount: { type: 'integer', required: true },
    passed: { type: 'integer', required: true },
    failed: { type: 'integer', required: true },
    notRun: { type: 'integer', required: true },
    passRate: { oneOf: [{ type: 'number' }, { type: 'null' }], required: true },
    tokens: { type: 'number', required: true },
    steps: { type: 'number', required: true },
    source: { oneOf: [{ type: 'string', enum: ['live', 'file', 'mixed'] }, { type: 'null' }], required: true },
    sources: {
      type: 'object',
      additionalProperties: false,
      properties: {
        live: { type: 'integer', required: true },
        file: { type: 'integer', required: true },
      },
    },
    cases: { type: 'array', required: true, items: reportCaseSchema },
    trajectory: {
      type: 'object',
      additionalProperties: false,
      properties: {
        sessions: { type: 'integer', required: true },
        turns: { type: 'number', required: true },
        messages: { type: 'number', required: true },
        steps: { type: 'number', required: true },
        tokens: { type: 'number', required: true },
        latencyMs: { type: 'number', required: true },
        toolErrors: { type: 'number', required: true },
        tools: { type: 'object', additionalProperties: true },
      },
    },
  },
}

const WATCH_ACTIONS = new Set(['attach', 'status', 'detach'])

/**
 * @typedef {object} EvalPluginConfig
 * @property {import('./core.js').EvalCase[]} [cases] Cases loaded at activation.
 * @property {import('./core.js').Baseline[]} [baselines] Baselines loaded at activation.
 * @property {(evalCase: import('./core.js').EvalCase) => object} [runner] Optional
 *   synchronous host runner. Used only when `eval_run` receives neither
 *   `liveSessionId` nor `sessionFile`; when neither is present, `eval_run` falls
 *   back to its mock argument.
 */

/**
 * Register the eval tools. All execution is delegated to the pure store in
 * `core.js`; this module only adapts tool arguments.
 *
 * `sessionQuery` is intentionally not a required Cordis injection: the plugin
 * remains useful without a session-query backend, and a missing service only
 * fails the `liveSessionId` path with a clear error.
 *
 * @param {import('@deepseek-ai/cordis').Context} ctx Cordis context with `tools`.
 * @param {EvalPluginConfig} [config] Plugin config from the bundle row.
 */
export function apply(ctx, config = {}) {
  if (!isFiberLive(ctx)) return
  const options = config ?? {}
  const store = createEvalStore()
  /** @type {Map<string, object>} Latest recorded-session summary per case. */
  const trajectories = new Map()
  /** @type {Map<string, 'live'|'file'>} Source of the latest recorded session per case. */
  const sources = new Map()
  /**
   * Explicit live watchers, keyed by session id. They are never created at
   * activation; only the `eval_watch` attach action adds one.
   *
   * @type {Map<string, { sessionId: string, watcher: ReturnType<typeof createWatcher>, attached: boolean }>}
   */
  const watchers = new Map()

  for (const evalCase of options.cases ?? []) store.defineCase(evalCase)
  for (const baseline of options.baselines ?? []) store.setBaseline(baseline)

  if (options.runner !== undefined && typeof options.runner !== 'function') {
    throw new TypeError('dsh-os-eval: config.runner must be a synchronous function')
  }

  // Live watchers are opt-in, but an explicit watcher must not outlive the
  // plugin that owns its listener. Test doubles without `effect` simply skip
  // this hook; `detach()` remains available to callers either way.
  if (typeof ctx.effect === 'function') {
    ctx.effect(() => () => {
      for (const entry of watchers.values()) entry.watcher.detach()
      watchers.clear()
    }, 'dsh-os-eval: live watchers')
  }

  const disposers = []
  const registerTool = (def) => {
    const dispose = ctx.tools.register(def)
    if (typeof dispose === 'function') disposers.push(dispose)
  }

  registerTool(defineTool({
    name: 'eval_run',
    description:
      'Run one eval case from a live session-query session, an exported session JSONL file, an '
      + 'injected host runner, or the mock fallback, grade it, and record the latest run. Never '
      + 'calls a model; a session is either read live through ctx.sessionQuery.readSession or from '
      + 'the one explicit file path supplied by the caller.',
    parameters: {
      caseId: {
        type: 'string',
        required: true,
        description: 'Id of a configured case, or of the optional inline case.',
      },
      case: {
        type: 'json',
        description:
          'Optional inline Case { id, name, input, expect, tags? }. Defining an existing id is an error.',
      },
      sessionFile: {
        type: 'string',
        description:
          'Path to one exported, uncompressed DSH session .jsonl file. Mutually exclusive with '
          + 'liveSessionId. Takes precedence over a host runner and the mock. The final assistant '
          + 'text, paired tool-call count, and summed usage are graded by the case expectations.',
      },
      liveSessionId: {
        type: 'string',
        description:
          'Id of a live or persisted DSH session read through ctx.sessionQuery.readSession. '
          + 'Mutually exclusive with sessionFile. Takes precedence over a host runner and the mock. '
          + 'When the session-query service is unavailable, the call fails with a clear error '
          + 'instead of silently falling back.',
      },
      mock: {
        type: 'object',
        additionalProperties: false,
        description:
          'Mock runner result. Used only when neither liveSessionId, sessionFile, nor a host '
          + 'runner is present. Defaults: output echoes the case input, steps/tokens/latencyMs are 0.',
        properties: {
          output: { type: 'json', description: 'Mock output; defaults to the case input as text.' },
          steps: { type: 'number', description: 'Mock step count.' },
          tokens: { type: 'number', description: 'Mock token count.' },
          latencyMs: { type: 'number', description: 'Mock latency in milliseconds.' },
        },
      },
      baseline: {
        type: 'object',
        additionalProperties: false,
        description: 'Optional baseline to store and compare with this run.',
        properties: {
          passRate: {
            type: 'number',
            required: true,
            description: 'Historical pass rate in [0, 1].',
          },
          p50Tokens: {
            type: 'number',
            required: true,
            description: 'Historical median token usage.',
          },
        },
      },
    },
    output: { schema: evalRunOutputSchema, render: renderJson },
    async execute(args) {
      if (args.sessionFile !== undefined && args.liveSessionId !== undefined) {
        throw new EvalError(
          'CONFLICTING_SESSION_SOURCE',
          'eval_run accepts either sessionFile or liveSessionId, not both',
        )
      }
      if (args.case !== undefined) store.defineCase(args.case)

      let run
      let trajectory = null
      let source = null
      /** @type {object|null} */
      let session = null
      if (args.sessionFile !== undefined) {
        session = readSessionFile(args.sessionFile)
        source = 'file'
      } else if (args.liveSessionId !== undefined) {
        session = await readLiveSession(ctx, args.liveSessionId)
        source = 'live'
      }

      if (session !== null) {
        const summary = summarizeSession(session)
        run = store.runCase(args.caseId, () => ({
          output: summary.output,
          steps: summary.steps,
          tokens: summary.tokens,
          latencyMs: summary.latencyMs,
        }))
        trajectory = summarizeTrajectory(session)
        trajectories.set(args.caseId, trajectory)
        if (source !== null) sources.set(args.caseId, source)
      } else {
        const mock = args.mock ?? {}
        const runner = options.runner ?? ((evalCase) => createMockRun(evalCase, mock))
        run = store.runCase(args.caseId, runner)
        trajectories.delete(args.caseId)
        sources.delete(args.caseId)
      }

      let comparison = null
      if (args.baseline !== undefined) {
        comparison = store.compareToBaseline(args.caseId, {
          caseId: args.caseId,
          passRate: args.baseline.passRate,
          p50Tokens: args.baseline.p50Tokens,
        })
      }

      return { run, comparison, trajectory, source }
    },
  }))

  registerTool(defineTool({
    name: 'eval_watch',
    description:
      'Attach to, inspect, or detach an explicit live watcher for one DSH session\'s session/event '
      + 'feed. Attach registers one in-memory listener; status reports observed-event and paired-step '
      + 'counts; detach stops one or all watchers. Watchers are never created automatically, keep '
      + 'events only in memory, and are not persisted across plugin restarts.',
    parameters: {
      action: {
        type: 'string',
        required: true,
        enum: ['attach', 'status', 'detach'],
        description:
          'attach starts watching sessionId; status lists one watcher or all watchers; detach stops '
          + 'one watcher, or every watcher when sessionId is omitted.',
      },
      sessionId: {
        type: 'string',
        description:
          'Target session id. Required for attach. Optional for status and detach: omit it to list '
          + 'or stop every watcher.',
      },
    },
    output: { schema: evalWatchOutputSchema, render: renderJson },
    isConcurrencySafe: (args) => args.action === 'status',
    async execute(args) {
      return runWatchAction(ctx, watchers, args)
    },
  }))

  registerTool(defineTool({
    name: 'eval_gate',
    description:
      'Evaluate stored eval runs against CI policy and return PASS, WARN, or FAIL with the affected '
      + 'case ids and reasons. Does not execute cases.',
    parameters: {
      maxFailRatio: {
        type: 'number',
        description: 'Allowed fraction of failed runs in [0, 1]. Default 0 (any failure fails).',
      },
      maxTokenRegression: {
        type: 'number',
        description: 'Allowed fractional token increase over baseline p50. Default 0.2 (+20%).',
      },
      tags: {
        type: 'array',
        items: { type: 'string' },
        description: 'Only evaluate cases carrying every listed tag.',
      },
    },
    output: { schema: evalGateOutputSchema, render: renderJson },
    isConcurrencySafe: () => true,
    async execute(args) {
      return store.gate(args)
    },
  }))

  registerTool(defineTool({
    name: 'eval_report',
    description:
      'Summarise eval cases and their latest runs as counts, tokens, status, failure reasons, the '
      + 'session source (live or file), and compact recorded-trajectory summaries. Never includes '
      + 'raw runner output, tool arguments, or tool results.',
    parameters: {
      tags: {
        type: 'array',
        items: { type: 'string' },
        description: 'Only include cases carrying every listed tag.',
      },
    },
    output: { schema: evalReportOutputSchema, render: renderJson },
    isConcurrencySafe: () => true,
    async execute(args) {
      const report = store.report(args)
      return withTrajectorySummaries(report, trajectories, sources)
    },
  }))

  if (typeof ctx.effect === 'function') {
    ctx.effect(() => () => {
      for (const dispose of disposers.reverse()) dispose()
    }, 'dsh-os-eval: tools')
  }
}

/**
 * Attach the latest recorded-session summary and source to each report case and
 * aggregate the selected summaries. The aggregate deliberately carries only
 * counts and tool names so `eval_report` remains a summary channel.
 *
 * @param {{ cases: object[] }} report Store report.
 * @param {Map<string, object>} trajectories Latest trajectory summary per case id.
 * @param {Map<string, 'live'|'file'>} sources Latest session source per case id.
 * @returns {object} Report extended with per-case `source`/`trajectory` and
 *   aggregate `source`, `sources`, and `trajectory` fields.
 */
function withTrajectorySummaries(report, trajectories, sources) {
  const aggregate = {
    sessions: 0,
    turns: 0,
    messages: 0,
    steps: 0,
    tokens: 0,
    latencyMs: 0,
    toolErrors: 0,
    tools: {},
  }
  const sourceCounts = { live: 0, file: 0 }
  const cases = report.cases.map((entry) => {
    const source = sources.get(entry.caseId) ?? null
    const trajectory = trajectories.get(entry.caseId) ?? null
    if (trajectory === null) return { ...entry, source, trajectory }

    if (source === 'live') sourceCounts.live += 1
    if (source === 'file') sourceCounts.file += 1

    aggregate.sessions += 1
    aggregate.turns += trajectory.turns
    aggregate.messages += trajectory.messages
    aggregate.steps += trajectory.steps
    aggregate.tokens += trajectory.tokens
    aggregate.latencyMs += trajectory.latencyMs
    aggregate.toolErrors += trajectory.toolErrors
    for (const tool of trajectory.tools) {
      aggregate.tools[tool] = (aggregate.tools[tool] ?? 0) + 1
    }
    return { ...entry, source, trajectory }
  })

  return {
    ...report,
    source: overallSource(cases),
    sources: sourceCounts,
    cases,
    trajectory: aggregate,
  }
}

/**
 * @param {{ source: 'live'|'file'|null }[]} cases Selected report rows.
 * @returns {'live'|'file'|'mixed'|null} Shared source, `mixed`, or null when no
 *   selected case has a recorded session.
 */
function overallSource(cases) {
  const present = new Set()
  for (const entry of cases) {
    if (entry.source !== null) present.add(entry.source)
  }
  if (present.size === 0) return null
  if (present.size === 1) return [...present][0]
  return 'mixed'
}

/**
 * Execute one explicit `eval_watch` action against the plugin-owned watcher
 * table. No watcher is created during plugin activation; `attach` is the only
 * action that subscribes.
 *
 * @param {object} ctx Cordis context carrying `on`.
 * @param {Map<string, { sessionId: string, watcher: ReturnType<typeof createWatcher>, attached: boolean }>} watchers
 *   Watchers owned by this plugin instance.
 * @param {{ action?: string, sessionId?: string }} args Tool arguments.
 * @returns {{
 *   action: 'attach'|'status'|'detach',
 *   watchers: object[],
 * }} Action plus one compact row per targeted watcher.
 * @throws {EvalError} `INVALID_ACTION` for an unknown action, `INVALID_SESSION_ID`
 *   for a missing attach id or a malformed target id, or the watcher's own
 *   subscription failure.
 */
function runWatchAction(ctx, watchers, args) {
  const input = args ?? {}
  const action = input.action
  if (!WATCH_ACTIONS.has(action)) {
    throw new EvalError(
      'INVALID_ACTION',
      'eval_watch action must be "attach", "status", or "detach"',
    )
  }

  if (action === 'attach') {
    const sessionId = requireWatchSessionId(input.sessionId)
    let entry = watchers.get(sessionId)
    if (entry === undefined) {
      const watcher = createWatcher({ ctx, sessionId })
      watcher.attach()
      entry = { sessionId, watcher, attached: true }
      watchers.set(sessionId, entry)
    }
    return { action, watchers: [watcherStatus(entry)] }
  }

  if (input.sessionId !== undefined) {
    const sessionId = requireWatchSessionId(input.sessionId)
    const entry = watchers.get(sessionId)
    if (entry === undefined) {
      return { action, watchers: [emptyWatcherStatus(sessionId)] }
    }
    if (action === 'status') {
      return { action, watchers: [watcherStatus(entry)] }
    }

    // Detach first, then count the retained history for the final row; the
    // watcher is no longer addressable after the map delete.
    entry.watcher.detach()
    const final = watcherStatus(entry, false)
    watchers.delete(sessionId)
    return { action, watchers: [final] }
  }

  if (action === 'status') {
    return {
      action,
      watchers: [...watchers.values()].map((entry) => watcherStatus(entry)),
    }
  }

  // detach without a sessionId is the explicit "stop everything" action.
  const detached = []
  for (const entry of watchers.values()) {
    entry.watcher.detach()
    detached.push(watcherStatus(entry, false))
  }
  watchers.clear()
  return { action, watchers: detached }
}

/**
 * Compact, privacy-preserving state for one watcher row. Raw events, tool
 * arguments, and tool results never leave the tool through this shape.
 *
 * @param {{ sessionId: string, watcher: ReturnType<typeof createWatcher>, attached: boolean }} entry
 *   Watcher table entry.
 * @param {boolean} [attached] Override for an entry being detached.
 * @returns {{
 *   sessionId: string,
 *   attached: boolean,
 *   events: number,
 *   steps: number,
 *   paired: number,
 *   toolErrors: number,
 *   tools: string[],
 * }} Counts and tool names only.
 */
function watcherStatus(entry, attached = entry.attached) {
  const steps = entry.watcher.trajectory()
  /** @type {string[]} */
  const tools = []
  for (const step of steps) {
    if (!tools.includes(step.tool)) tools.push(step.tool)
  }
  return {
    sessionId: entry.sessionId,
    attached,
    events: entry.watcher.snapshot().length,
    steps: steps.length,
    paired: steps.filter((step) => step.hasResult).length,
    toolErrors: steps.filter((step) => step.isError === true).length,
    tools,
  }
}

/**
 * @param {string} sessionId Session id with no active watcher.
 * @returns {object} Zeroed watcher row with `attached: false`.
 */
function emptyWatcherStatus(sessionId) {
  return {
    sessionId,
    attached: false,
    events: 0,
    steps: 0,
    paired: 0,
    toolErrors: 0,
    tools: [],
  }
}

/**
 * @param {unknown} value Candidate watcher session id.
 * @returns {string} The validated id.
 * @throws {EvalError} `INVALID_SESSION_ID` when the value is not a non-empty string.
 */
function requireWatchSessionId(value) {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new EvalError(
      'INVALID_SESSION_ID',
      'eval_watch requires a non-empty sessionId for attach, or to target one watcher',
    )
  }
  return value
}

/**
 * Deterministic mock runner used when the host injected no runner. It is a
 * test fixture, not a model adapter.
 *
 * @param {import('./core.js').EvalCase} evalCase Case being run.
 * @param {object} mock Mock values supplied through the `eval_run` tool.
 * @returns {{ output: unknown, steps: number, tokens: number, latencyMs: number }} Mock run result.
 */
function createMockRun(evalCase, mock) {
  return {
    output: Object.hasOwn(mock, 'output') ? mock.output : inputAsText(evalCase.input),
    steps: mock.steps ?? 0,
    tokens: mock.tokens ?? 0,
    latencyMs: mock.latencyMs ?? 0,
  }
}

/**
 * @param {unknown} input Case input.
 * @returns {string} Text form used by the default mock.
 */
function inputAsText(input) {
  if (typeof input === 'string') return input
  if (input === undefined) return ''
  try {
    const text = JSON.stringify(input)
    return text === undefined ? String(input) : text
  } catch {
    return String(input)
  }
}
