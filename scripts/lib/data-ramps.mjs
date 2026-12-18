/**
 * Data-colour ramps: resolve, validate, and emit `@ds-mo/tokens/ramps`.
 *
 * The rules live in one place, the `ramps` block of token-family:color.data in
 * src/agent/token-families.agent.json. This module:
 *
 * 1. resolves every hue the data families use to its reference tones (L, C, H,
 *    and the Figma-mirror hex) from the normalized token graph,
 * 2. fails the build if a shipped data-sequence or data-diverging token does not
 *    alias the reference tone the spec names for its step count and index, and
 * 3. renders dist/ramps.{mjs,cjs,d.ts}: the runtime in ./data-ramp-runtime.mjs
 *    plus the OKLCH helpers it calls, serialised with the resolved data.
 */
import * as oklch from '../../tools/color-system/oklch-utils.mjs';
import { createDataRamps } from './data-ramp-runtime.mjs';

export const RAMP_THEMES = Object.freeze(['light', 'dark']);

// Helpers createDataRamps calls, directly or transitively. They are serialised
// in dependency order; the emitted-module test fails if one is missing.
const RUNTIME_HELPERS = Object.freeze([
  'clamp01',
  'oklchToOklab',
  'oklabToXyz',
  'oklchToXyz',
  'xyzToDisplayP3Linear',
  'xyzToSrgbLinear',
  'linearToEncoded',
  'isDisplayP3InGamut',
  'fitOklchToP3Gamut',
  'oklchToHex',
]);

// Only this algorithm is implemented; the spec states it so the rule is
// machine-readable, and the build refuses a spec that asks for anything else.
const FIXED_GENERATION = Object.freeze({
  space: 'oklch',
  hue: 'family',
  lightness: 'equal-steps',
  endpointChroma: 'own',
  gamut: 'display-p3',
  lightnessRounding: 'whole-percent',
  chromaRounding: 'floor-hundredth',
  output: 'oklch',
  fallback: 'srgb-hex',
});

const TONES = Object.freeze(['strong', 'bold', 'medium', 'faint']);

function fail(message) {
  throw new Error(`data ramps: ${message}`);
}

function parseCssOklch(value, cssName) {
  const match = /^oklch\(([\d.]+)% ([\d.]+) ([\d.]+)\)$/.exec(value);
  if (!match) fail(`${cssName} does not resolve to an oklch() literal (${value}).`);
  return { l: Number(match[1]) / 100, c: Number(match[2]), h: Number(match[3]) };
}

function literalOf(node) {
  const value = node.values[node.defaultMode];
  if (value.kind !== 'literal') fail(`${node.cssName} must be a literal reference color.`);
  const hex = value.raw && typeof value.raw.hex === 'string' ? value.raw.hex.toUpperCase() : null;
  if (!hex || !/^#[0-9A-F]{6}$/.test(hex)) fail(`${node.cssName} has no six-digit hex.`);
  return { ...parseCssOklch(value.cssValue, node.cssName), css: value.cssValue, hex };
}

/** Reference tones per theme and hue name: tones[theme][hue] = { h, strong, bold, medium, faint }. */
function collectReferenceTones(graph) {
  const tones = Object.fromEntries(RAMP_THEMES.map(theme => [theme, {}]));
  for (const node of graph.nodes) {
    if (node.category !== 'colors' || node.layer !== 'reference') continue;
    const tone = String(node.path.at(-1)).split('-').at(-1).toLowerCase();
    if (!TONES.includes(tone)) continue;

    let theme;
    let hue;
    if (node.path[0] === 'grey') {
      theme = RAMP_THEMES.find(candidate => String(node.path[1]).toLowerCase().includes(`-${candidate}-`));
      hue = 'grey';
    } else if (RAMP_THEMES.includes(node.path[0])) {
      theme = node.path[0];
      const match = /^([a-z]+)-\d+$/.exec(node.path[1]);
      hue = match ? match[1] : null;
    }
    if (!theme || !hue) continue;

    const literal = literalOf(node);
    const entry = (tones[theme][hue] ??= { h: literal.h });
    if (hue !== 'grey' && entry.h !== literal.h) {
      fail(`${node.cssName} hue ${literal.h} differs from its family hue ${entry.h}.`);
    }
    entry[tone] = { l: literal.l, c: literal.c, css: literal.css, hex: literal.hex, cssName: node.cssName };
  }
  return tones;
}

function familyStepTokens(graph, prefix) {
  const families = new Map();
  for (const node of graph.nodes) {
    if (node.category !== 'colors' || node.layer !== 'data') continue;
    const match = new RegExp(`^--color-data-${prefix}-([a-z]+(?:-[a-z]+)*)-(\\d+)-(\\d+)$`).exec(node.cssName);
    if (!match) continue;
    const [, name, steps, index] = match;
    const family = families.get(name) ?? new Map();
    families.set(name, family);
    const list = family.get(Number(steps)) ?? [];
    family.set(Number(steps), list);
    list[Number(index) - 1] = node;
  }
  return families;
}

function aliasTarget(node, theme) {
  const value = node.values[theme];
  if (!value) fail(`${node.cssName} has no ${theme} value.`);
  if (value.kind !== 'alias') fail(`${node.cssName} (${theme}) must alias a reference tone.`);
  return value.target;
}

function assertGeneration(rule, label) {
  for (const [key, expected] of Object.entries(FIXED_GENERATION)) {
    if (rule[key] !== expected) fail(`${label}.${key} must be "${expected}"; received ${JSON.stringify(rule[key])}.`);
  }
  for (const key of ['from', 'to', 'innerChroma']) {
    if (!TONES.includes(rule[key])) fail(`${label}.${key} must name a tone (${TONES.join(', ')}).`);
  }
  if (!Number.isInteger(rule.minSteps) || !Number.isInteger(rule.maxSteps) || rule.minSteps > rule.maxSteps) {
    fail(`${label} needs integer minSteps <= maxSteps.`);
  }
}

function assertTokenSteps(tokenSteps, label) {
  if (!tokenSteps || typeof tokenSteps !== 'object') fail(`${label} must be an object.`);
  for (const [steps, tones] of Object.entries(tokenSteps)) {
    if (!/^\d+$/.test(steps)) fail(`${label} key ${steps} must be a step count.`);
    if (!Array.isArray(tones) || !tones.length || tones.some(tone => !TONES.includes(tone))) {
      fail(`${label}.${steps} must list tones from ${TONES.join(', ')}.`);
    }
  }
}

/** Return the `ramps` block of token-family:color.data from the agent source. */
export function rampSpecFromAgentSource(agentSource) {
  const family = agentSource.families.find(entry => entry.id === 'token-family:color.data');
  if (!family || !family.ramps) fail('token-family:color.data has no ramps block.');
  return family.ramps;
}

/**
 * Validate the spec against the graph and resolve the data the runtime needs.
 * Throws when a shipped token disagrees with the spec.
 */
export function buildRampData(graph, spec) {
  const { sequential, diverging } = spec;
  if (!sequential || !diverging) fail('ramps needs sequential and diverging blocks.');
  assertTokenSteps(sequential.tokenSteps, 'ramps.sequential.tokenSteps');
  assertTokenSteps(diverging.tokenSteps, 'ramps.diverging.tokenSteps');
  assertGeneration(sequential.generated, 'ramps.sequential.generated');
  assertGeneration(diverging.generated, 'ramps.diverging.generated');

  const seqDefined = Object.keys(sequential.tokenSteps).map(Number).sort((a, b) => a - b);
  seqDefined.forEach((steps, index) => {
    if (steps !== index + 1) fail('ramps.sequential.tokenSteps must cover 1..N without gaps.');
    if (sequential.tokenSteps[steps].length !== steps) fail(`ramps.sequential.tokenSteps.${steps} must list ${steps} tones.`);
  });
  if (sequential.generated.minSteps !== seqDefined.length + 1) {
    fail('ramps.sequential.generated.minSteps must follow the last token-defined step count.');
  }

  const divDefined = Object.keys(diverging.tokenSteps).map(Number).sort((a, b) => a - b);
  divDefined.forEach((steps, index) => {
    if (steps !== 3 + index * 2) fail('ramps.diverging.tokenSteps must cover the odd counts 3..N without gaps.');
    if (diverging.tokenSteps[steps].length !== (steps - 1) / 2) {
      fail(`ramps.diverging.tokenSteps.${steps} must list ${(steps - 1) / 2} tones (one arm).`);
    }
  });
  if (diverging.generated.minSteps !== divDefined.at(-1) + 2 || diverging.generated.minSteps % 2 === 0) {
    fail('ramps.diverging.generated.minSteps must be the next odd count after the token-defined ones.');
  }
  const midpoint = diverging.midpoint;
  if (!midpoint || !TONES.includes(midpoint.tone) || typeof midpoint.hue !== 'string') {
    fail('ramps.diverging.midpoint needs a hue and a tone.');
  }

  const tones = collectReferenceTones(graph);
  const usedHues = new Set();
  const toneFor = (theme, hue, tone, context) => {
    const entry = tones[theme][hue];
    if (!entry || !entry[tone]) fail(`${context}: no ${theme} reference ${hue} ${tone} tone.`);
    return entry[tone];
  };

  // Sequential: every shipped step count must be token-defined and match the spec.
  const sequenceFamilies = familyStepTokens(graph, 'sequence');
  if (!sequenceFamilies.size) fail('no data-sequence tokens were found.');
  for (const [hue, family] of sequenceFamilies) {
    usedHues.add(hue);
    const shipped = [...family.keys()].sort((a, b) => a - b);
    if (shipped.join() !== seqDefined.join()) {
      fail(`data-sequence-${hue} ships steps ${shipped.join(', ')}; the spec defines ${seqDefined.join(', ')}.`);
    }
    for (const steps of seqDefined) {
      const expected = sequential.tokenSteps[steps];
      const nodes = family.get(steps);
      if (nodes.length !== steps || nodes.some(node => !node)) fail(`data-sequence-${hue}-${steps} is missing an index.`);
      for (const theme of RAMP_THEMES) {
        nodes.forEach((node, index) => {
          const want = toneFor(theme, hue, expected[index], node.cssName).cssName;
          const got = aliasTarget(node, theme);
          if (got !== want) fail(`${node.cssName} (${theme}) aliases ${got}; the ramp spec expects ${want}.`);
        });
      }
    }
  }

  // Diverging: arms run extreme → midpoint; the second arm is mirrored.
  const divergingFamilies = familyStepTokens(graph, 'diverging');
  const palettes = {};
  for (const [palette, family] of divergingFamilies) {
    const hues = palette.split('-');
    if (hues.length !== 2) fail(`data-diverging-${palette} must name exactly two hues.`);
    hues.forEach(hue => usedHues.add(hue));
    palettes[palette] = hues;
    const shipped = [...family.keys()].sort((a, b) => a - b);
    if (shipped.join() !== divDefined.join()) {
      fail(`data-diverging-${palette} ships steps ${shipped.join(', ')}; the spec defines ${divDefined.join(', ')}.`);
    }
    for (const steps of divDefined) {
      const arm = diverging.tokenSteps[steps];
      const nodes = family.get(steps);
      if (nodes.length !== steps || nodes.some(node => !node)) fail(`data-diverging-${palette}-${steps} is missing an index.`);
      for (const theme of RAMP_THEMES) {
        const expected = [
          ...arm.map(tone => toneFor(theme, hues[0], tone, palette).cssName),
          toneFor(theme, midpoint.hue, midpoint.tone, palette).cssName,
          ...arm.map(tone => toneFor(theme, hues[1], tone, palette).cssName).reverse(),
        ];
        nodes.forEach((node, index) => {
          const got = aliasTarget(node, theme);
          if (got !== expected[index]) {
            fail(`${node.cssName} (${theme}) aliases ${got}; the ramp spec expects ${expected[index]}.`);
          }
        });
      }
    }
  }

  const runtimeTones = {};
  const neutral = {};
  for (const theme of RAMP_THEMES) {
    runtimeTones[theme] = {};
    for (const hue of [...usedHues].sort()) {
      const entry = { h: tones[theme][hue] ? tones[theme][hue].h : null };
      for (const tone of TONES) {
        const { l, c, css, hex } = toneFor(theme, hue, tone, `hue ${hue}`);
        entry[tone] = { l, c, css, hex };
      }
      runtimeTones[theme][hue] = entry;
    }
    const mid = toneFor(theme, midpoint.hue, midpoint.tone, 'diverging midpoint');
    neutral[theme] = { css: mid.css, hex: mid.hex };
  }

  const pick = rule => ({ from: rule.from, to: rule.to, innerChroma: rule.innerChroma });
  return {
    themes: [...RAMP_THEMES],
    sequential: {
      hues: [...sequenceFamilies.keys()].sort(),
      tokenSteps: sequential.tokenSteps,
      maxSteps: sequential.generated.maxSteps,
      generated: pick(sequential.generated),
    },
    diverging: {
      palettes,
      tokenSteps: diverging.tokenSteps,
      maxSteps: diverging.generated.maxSteps,
      generated: pick(diverging.generated),
    },
    tones: runtimeTones,
    neutral,
  };
}

function serialisedRuntime() {
  const helpers = RUNTIME_HELPERS.map(name => {
    if (typeof oklch[name] !== 'function') fail(`oklch-utils does not export ${name}.`);
    return oklch[name].toString();
  });
  return [...helpers, createDataRamps.toString()].join('\n\n');
}

const HEADER = `// @ds-mo/tokens/ramps — generated by scripts/lib/data-ramps.mjs. Do not edit.
// Data-colour ramps for charts. Rules: token-family:color.data "ramps" in
// @ds-mo/tokens/agent and docs/guidelines/color-generation.md §14.`;

function quoteUnion(values) {
  return values.map(value => `'${value}'`).join(' | ') || 'never';
}

/** Render dist/ramps.{mjs,cjs,d.ts} for the resolved ramp data. */
export function renderRampModules(data) {
  const body = `${serialisedRuntime()}

const RAMP_DATA = ${JSON.stringify(data, null, 2)};

const api = createDataRamps(RAMP_DATA);`;
  const sequentialHues = JSON.stringify(data.sequential.hues);
  const palettes = JSON.stringify(Object.keys(data.diverging.palettes).sort());

  const esm = `${HEADER}
${body}

export const SEQUENTIAL_HUES = Object.freeze(${sequentialHues});
export const DIVERGING_PALETTES = Object.freeze(${palettes});
export const MAX_SEQUENTIAL_STEPS = ${data.sequential.maxSteps};
export const MAX_DIVERGING_STEPS = ${data.diverging.maxSteps};
export const sequentialRamp = api.sequentialRamp;
export const divergingRamp = api.divergingRamp;
`;

  const cjs = `${HEADER}
'use strict';

${body}

exports.SEQUENTIAL_HUES = Object.freeze(${sequentialHues});
exports.DIVERGING_PALETTES = Object.freeze(${palettes});
exports.MAX_SEQUENTIAL_STEPS = ${data.sequential.maxSteps};
exports.MAX_DIVERGING_STEPS = ${data.diverging.maxSteps};
exports.sequentialRamp = api.sequentialRamp;
exports.divergingRamp = api.divergingRamp;
`;

  const seq = data.sequential;
  const div = data.diverging;
  const dts = `${HEADER}

export type DataRampTheme = ${quoteUnion(data.themes)};
export type SequentialHue = ${quoteUnion(seq.hues)};
export type DivergingPalette = ${quoteUnion(Object.keys(div.palettes).sort())};

export declare const SEQUENTIAL_HUES: readonly SequentialHue[];
export declare const DIVERGING_PALETTES: readonly DivergingPalette[];
export declare const MAX_SEQUENTIAL_STEPS: ${seq.maxSteps};
export declare const MAX_DIVERGING_STEPS: ${div.maxSteps};

/**
 * Colour format of ramp output. \`oklch\` (the default) returns CSS strings such as
 * \`oklch(50% 0.18 250)\`, supported from Chrome 111, Safari 15.4, and Firefox 113,
 * the same baseline as the token CSS. \`hex\` returns uppercase sRGB hex, the
 * fallback for older browsers or code that parses colours itself.
 */
export type DataRampFormat = 'oklch' | 'hex';

export interface DataRampOptions {
  /** Defaults to \`oklch\`. */
  format?: DataRampFormat;
}

/**
 * Ordered colours for a one-directional chart scale, as CSS oklch() strings
 * (or uppercase sRGB hex with \`{ format: 'hex' }\`).
 *
 * Index 0 is the most emphatic step (token index 1); the last is the least.
 * 1–${Object.keys(seq.tokenSteps).length} steps return the data-sequence-{hue}-{steps}-* token values exactly
 * (their oklch() values, or their Figma hex with \`{ format: 'hex' }\`).
 * ${Object.keys(seq.tokenSteps).length + 1}–${seq.maxSteps} steps are generated in OKLCH: equal lightness steps from the hue's
 * ${seq.generated.from} tone to its ${seq.generated.to} tone, inner stops at its ${seq.generated.innerChroma} chroma, fitted to Display P3
 * and rounded like token names (whole-percent L, chroma floored to 0.01). Hex is that colour clipped to sRGB.
 * Throws a RangeError above ${seq.maxSteps} steps: use a continuous scale instead.
 */
export declare function sequentialRamp(
  hue: SequentialHue,
  steps: number,
  theme: DataRampTheme,
  options?: DataRampOptions,
): string[];

/**
 * Colours for a scale with a meaningful midpoint, as CSS oklch() strings
 * (or uppercase sRGB hex with \`{ format: 'hex' }\`).
 *
 * Steps must be odd (3–${div.maxSteps}); the middle entry is the neutral midpoint.
 * ${Object.keys(div.tokenSteps).join(', ')} steps return the data-diverging-{palette}-{steps}-* token values
 * exactly; larger counts generate each arm with the sequential rule.
 */
export declare function divergingRamp(
  palette: DivergingPalette,
  steps: number,
  theme: DataRampTheme,
  options?: DataRampOptions,
): string[];
`;

  return new Map([
    ['ramps.mjs', esm],
    ['ramps.cjs', cjs],
    ['ramps.d.ts', dts],
  ]);
}
