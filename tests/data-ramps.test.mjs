import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import { compileTokenProject } from '../scripts/lib/token-compiler.mjs';
import { buildRampData, rampSpecFromAgentSource } from '../scripts/lib/data-ramps.mjs';
import { createDataRamps } from '../scripts/lib/data-ramp-runtime.mjs';
import { fitOklchToP3Gamut, isDisplayP3InGamut, oklchToHex } from '../tools/color-system/oklch-utils.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const production = await compileTokenProject({ root });
const agentSource = JSON.parse(await readFile(path.join(root, 'src/agent/token-families.agent.json'), 'utf8'));
const spec = rampSpecFromAgentSource(agentSource);
const data = buildRampData(production.graph, spec);
const source = createDataRamps(data);
const esm = await import('../dist/ramps.mjs');
const cjs = createRequire(import.meta.url)('../dist/ramps.cjs');

const THEMES = ['light', 'dark'];
const HEX = /^#[0-9A-F]{6}$/;
const OKLCH = /^oklch\((\d+)% (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)\)$/;
const AS_HEX = { format: 'hex' };
const seqMax = spec.sequential.generated.maxSteps;
const seqTokenMax = Object.keys(spec.sequential.tokenSteps).length;

function tokenHex(cssName, theme) {
  const node = production.graph.byCssName.get(cssName);
  assert.ok(node, `${cssName} exists`);
  return node.values[theme].raw.hex.toUpperCase();
}

// The oklch() value a data token resolves to: the cssValue of the reference tone it aliases.
function tokenCss(cssName, theme) {
  const node = production.graph.byCssName.get(cssName);
  assert.ok(node, `${cssName} exists`);
  const target = production.graph.byCssName.get(node.values[theme].target);
  assert.ok(target, `${cssName} (${theme}) aliases a reference tone`);
  return target.values[target.defaultMode].cssValue;
}

function tokenRamp(family, steps, theme, format = 'oklch') {
  const value = format === 'hex' ? tokenHex : tokenCss;
  return Array.from({ length: steps }, (_, index) => value(`--color-data-${family}-${steps}-${index + 1}`, theme));
}

function parseOklch(css) {
  const match = OKLCH.exec(css);
  assert.ok(match, `${css} is an oklch() string`);
  return { l: Number(match[1]) / 100, c: Number(match[2]), h: Number(match[3]) };
}

// OKLab lightness of an sRGB hex, to check what consumers actually receive.
function oklabL(hex) {
  const [r, g, b] = [1, 3, 5].map(index => {
    const value = parseInt(hex.slice(index, index + 2), 16) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  const l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b;
  const m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b;
  const s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b;
  return 0.2104542553 * Math.cbrt(l) + 0.793617785 * Math.cbrt(m) - 0.0040720468 * Math.cbrt(s);
}

test('the ramp spec caps and token-defined counts match the published constants', () => {
  assert.equal(esm.MAX_SEQUENTIAL_STEPS, seqMax);
  assert.equal(esm.MAX_DIVERGING_STEPS, spec.diverging.generated.maxSteps);
  assert.deepEqual([...esm.SEQUENTIAL_HUES], ['blue']);
  assert.deepEqual([...esm.DIVERGING_PALETTES], ['blue-orange']);
  assert.equal(seqTokenMax, 4);
  assert.equal(spec.sequential.generated.minSteps, 5);
});

test('1 to 4 sequential steps return the data-sequence token values exactly, in both themes and formats', () => {
  for (const theme of THEMES) {
    for (let steps = 1; steps <= seqTokenMax; steps += 1) {
      assert.deepEqual(esm.sequentialRamp('blue', steps, theme), tokenRamp('sequence-blue', steps, theme), `${theme} ${steps}`);
      assert.deepEqual(
        esm.sequentialRamp('blue', steps, theme, AS_HEX),
        tokenRamp('sequence-blue', steps, theme, 'hex'),
        `${theme} ${steps} hex`,
      );
    }
  }
  assert.deepEqual(esm.sequentialRamp('blue', 3, 'light'), ['oklch(32% 0.09 250)', 'oklch(50% 0.18 250)', 'oklch(70% 0.18 250)']);
});

test('oklch is the default format', () => {
  for (const options of [undefined, {}, { format: undefined }, { format: 'oklch' }]) {
    assert.deepEqual(esm.sequentialRamp('blue', 6, 'dark', options), esm.sequentialRamp('blue', 6, 'dark'));
    assert.deepEqual(esm.divergingRamp('blue-orange', 11, 'dark', options), esm.divergingRamp('blue-orange', 11, 'dark'));
  }
  assert.match(esm.sequentialRamp('blue', 6, 'dark')[0], OKLCH);
});

test('3, 5, 7, and 9 diverging steps return the data-diverging token values exactly', () => {
  for (const theme of THEMES) {
    for (const steps of [3, 5, 7, 9]) {
      assert.deepEqual(
        esm.divergingRamp('blue-orange', steps, theme),
        tokenRamp('diverging-blue-orange', steps, theme),
        `${theme} ${steps}`,
      );
      assert.deepEqual(
        esm.divergingRamp('blue-orange', steps, theme, AS_HEX),
        tokenRamp('diverging-blue-orange', steps, theme, 'hex'),
        `${theme} ${steps} hex`,
      );
    }
  }
});

test('generated sequential ramps run from the strong token to the faint token', () => {
  for (const theme of THEMES) {
    for (const format of ['oklch', 'hex']) {
      const [strong, , , faint] = tokenRamp('sequence-blue', 4, theme, format);
      for (let steps = seqTokenMax + 1; steps <= seqMax; steps += 1) {
        const ramp = esm.sequentialRamp('blue', steps, theme, { format });
        assert.equal(ramp.length, steps);
        assert.equal(ramp[0], strong, `${theme} ${steps} ${format} starts at strong`);
        assert.equal(ramp.at(-1), faint, `${theme} ${steps} ${format} ends at faint`);
      }
    }
  }
});

test('generated inner stops sit at equal OKLCH lightness steps with the bold chroma, fitted to P3 and rounded', () => {
  for (const theme of THEMES) {
    const tones = data.tones[theme].blue;
    for (let steps = seqTokenMax + 1; steps <= seqMax; steps += 1) {
      const ramp = esm.sequentialRamp('blue', steps, theme);
      const hex = esm.sequentialRamp('blue', steps, theme, AS_HEX);
      for (let index = 1; index < steps - 1; index += 1) {
        const percent = Math.round((tones.strong.l + ((tones.faint.l - tones.strong.l) * index) / (steps - 1)) * 100);
        const c = Math.floor(fitOklchToP3Gamut(percent / 100, tones.bold.c, tones.h).c * 100 + 1e-9) / 100;
        assert.equal(ramp[index], `oklch(${percent}% ${c} ${tones.h})`, `${theme} ${steps}[${index}]`);
        assert.equal(hex[index], oklchToHex(percent / 100, c, tones.h), `${theme} ${steps}[${index}] hex`);
      }
    }
  }
});

test('generated inner stops stay inside Display P3, and every hex fallback is its oklch() colour clipped to sRGB', () => {
  for (const theme of THEMES) {
    for (let steps = seqTokenMax + 1; steps <= seqMax; steps += 1) {
      const ramp = esm.sequentialRamp('blue', steps, theme);
      const hex = esm.sequentialRamp('blue', steps, theme, AS_HEX);
      ramp.forEach((css, index) => {
        const { l, c, h } = parseOklch(css);
        // Endpoints are shipped token values; only the generated stops are fitted.
        if (index > 0 && index < steps - 1) assert.ok(isDisplayP3InGamut(l, c, h), `${theme} ${steps}[${index}] ${css} is in P3`);
        assert.equal(hex[index], oklchToHex(l, c, h), `${theme} ${steps}[${index}] hex matches ${css}`);
      });
    }
  }
});

test('delivered lightness is monotonic and close to evenly spaced', () => {
  for (const theme of THEMES) {
    for (let steps = seqTokenMax + 1; steps <= seqMax; steps += 1) {
      const lightness = esm.sequentialRamp('blue', steps, theme, AS_HEX).map(oklabL);
      const deltas = lightness.slice(1).map((value, index) => value - lightness[index]);
      const expected = (lightness.at(-1) - lightness[0]) / (steps - 1);
      for (const delta of deltas) {
        // Light ramps get lighter from strong to faint; dark ramps get darker.
        assert.ok(theme === 'light' ? delta > 0 : delta < 0, `${theme} ${steps} is monotonic`);
        assert.ok(Math.abs(delta - expected) < 0.02, `${theme} ${steps} step ${delta.toFixed(3)} ≈ ${expected.toFixed(3)}`);
      }
    }
  }
});

test('every ramp is oklch() by default and uppercase six-digit sRGB hex with format hex', () => {
  for (const theme of THEMES) {
    for (let steps = 1; steps <= seqMax; steps += 1) {
      for (const css of esm.sequentialRamp('blue', steps, theme)) assert.match(css, OKLCH);
      for (const hex of esm.sequentialRamp('blue', steps, theme, AS_HEX)) assert.match(hex, HEX);
    }
    for (let steps = 3; steps <= esm.MAX_DIVERGING_STEPS; steps += 2) {
      const ramp = esm.divergingRamp('blue-orange', steps, theme);
      assert.equal(ramp.length, steps);
      for (const css of ramp) assert.match(css, OKLCH);
      for (const hex of esm.divergingRamp('blue-orange', steps, theme, AS_HEX)) assert.match(hex, HEX);
    }
  }
});

test('generated diverging arms use the sequential rule around the neutral midpoint', () => {
  for (const theme of THEMES) {
    const both = createDataRamps({ ...data, sequential: { ...data.sequential, hues: ['blue', 'orange'] } });
    for (const format of ['oklch', 'hex']) {
      const ramp = esm.divergingRamp('blue-orange', 11, theme, { format });
      const midpoint = (format === 'hex' ? tokenHex : tokenCss)('--color-data-diverging-blue-orange-9-5', theme);
      assert.deepEqual(ramp.slice(0, 5), both.sequentialRamp('blue', 5, theme, { format }));
      assert.equal(ramp[5], midpoint);
      assert.deepEqual(ramp.slice(6), both.sequentialRamp('orange', 5, theme, { format }).reverse());
    }
  }
});

test('ramps are deterministic and return fresh arrays', () => {
  for (const options of [undefined, AS_HEX]) {
    const first = esm.sequentialRamp('blue', 7, 'light', options);
    first[0] = 'black';
    assert.deepEqual(esm.sequentialRamp('blue', 7, 'light', options), esm.sequentialRamp('blue', 7, 'light', options));
    assert.notEqual(esm.sequentialRamp('blue', 7, 'light', options)[0], 'black');
  }
  const tokens = esm.sequentialRamp('blue', 4, 'dark');
  tokens.pop();
  assert.equal(esm.sequentialRamp('blue', 4, 'dark').length, 4);
});

test('the ESM and CommonJS builds match the authored runtime', () => {
  for (const theme of THEMES) {
    for (const options of [undefined, AS_HEX]) {
      for (let steps = 1; steps <= seqMax; steps += 1) {
        const expected = source.sequentialRamp('blue', steps, theme, options);
        assert.deepEqual(esm.sequentialRamp('blue', steps, theme, options), expected);
        assert.deepEqual(cjs.sequentialRamp('blue', steps, theme, options), expected);
      }
      for (let steps = 3; steps <= esm.MAX_DIVERGING_STEPS; steps += 2) {
        const expected = source.divergingRamp('blue-orange', steps, theme, options);
        assert.deepEqual(esm.divergingRamp('blue-orange', steps, theme, options), expected);
        assert.deepEqual(cjs.divergingRamp('blue-orange', steps, theme, options), expected);
      }
    }
  }
  assert.equal(cjs.MAX_SEQUENTIAL_STEPS, esm.MAX_SEQUENTIAL_STEPS);
});

test('the reference prototype endpoints hold for blue', () => {
  const light = esm.sequentialRamp('blue', 7, 'light');
  assert.equal(light[0], 'oklch(32% 0.09 250)');
  assert.equal(light.at(-1), 'oklch(92% 0.04 250)');
  const lightHex = esm.sequentialRamp('blue', 7, 'light', AS_HEX);
  assert.equal(lightHex[0], '#01345E');
  assert.equal(lightHex.at(-1), '#D1E7FF');
  assert.equal(esm.sequentialRamp('blue', 7, 'dark').at(-1), 'oklch(27% 0.05 250)');
  assert.equal(esm.sequentialRamp('blue', 7, 'dark', AS_HEX).at(-1), '#12283E');
});

test('invalid requests throw a RangeError naming the rule', () => {
  assert.throws(() => esm.sequentialRamp('blue', seqMax + 1, 'light'), /continuous scale/);
  assert.throws(() => esm.sequentialRamp('blue', 0, 'light'), RangeError);
  assert.throws(() => esm.sequentialRamp('blue', 2.5, 'light'), RangeError);
  assert.throws(() => esm.sequentialRamp('red', 5, 'light'), /unknown sequential hue/);
  assert.throws(() => esm.sequentialRamp('blue', 5), /theme must be one of light, dark/);
  assert.throws(() => esm.divergingRamp('blue-orange', 6, 'light'), /odd number/);
  assert.throws(() => esm.divergingRamp('blue-orange', 1, 'light'), /odd number/);
  assert.throws(() => esm.divergingRamp('blue-orange', 13, 'dark'), /continuous scale/);
  assert.throws(() => esm.divergingRamp('red-green', 5, 'dark'), /unknown diverging palette/);
  assert.throws(() => esm.sequentialRamp('blue', 5, 'light', { format: 'rgb' }), /format must be 'oklch' or 'hex'/);
  assert.throws(() => esm.divergingRamp('blue-orange', 5, 'light', { format: 'HEX' }), RangeError);
  assert.throws(() => esm.sequentialRamp('blue', 5, 'light', 'hex'), /options must be an object/);
});

test('the build rejects tokens that disagree with the ramp spec', () => {
  const swapped = structuredClone(spec);
  swapped.sequential.tokenSteps['3'] = ['bold', 'medium', 'faint'];
  assert.throws(() => buildRampData(production.graph, swapped), /data-sequence-blue-3-1 \(light\) aliases .*strong.*expects .*bold/);

  const capped = structuredClone(spec);
  capped.sequential.generated.minSteps = 6;
  assert.throws(() => buildRampData(production.graph, capped), /minSteps/);

  const otherSpace = structuredClone(spec);
  otherSpace.sequential.generated.space = 'srgb';
  assert.throws(() => buildRampData(production.graph, otherSpace), /space must be "oklch"/);

  const hexFirst = structuredClone(spec);
  hexFirst.diverging.generated.output = 'srgb-hex';
  assert.throws(() => buildRampData(production.graph, hexFirst), /output must be "oklch"/);
});

test('the shipped module is self-contained ES2017 for older bundlers', async () => {
  for (const file of ['ramps.mjs', 'ramps.cjs']) {
    const contents = await readFile(path.join(root, 'dist', file), 'utf8');
    assert.doesNotMatch(contents, /\?\?|\?\./, `${file} has no ?? or ?.`);
    assert.doesNotMatch(contents, /^\s*import\s|require\(/m, `${file} has no imports`);
  }
  const types = await readFile(path.join(root, 'dist/ramps.d.ts'), 'utf8');
  assert.match(
    types,
    /export declare function sequentialRamp\(\s*hue: SequentialHue,\s*steps: number,\s*theme: DataRampTheme,\s*options\?: DataRampOptions,\s*\): string\[\];/,
  );
  assert.match(
    types,
    /export declare function divergingRamp\(\s*palette: DivergingPalette,\s*steps: number,\s*theme: DataRampTheme,\s*options\?: DataRampOptions,\s*\): string\[\];/,
  );
  assert.match(types, /export type DataRampFormat = 'oklch' \| 'hex';/);
  assert.match(types, /export type SequentialHue = 'blue';/);
});

test('package.json exposes the ramps entry for ESM, CommonJS, and pre-exports TypeScript', async () => {
  const pkg = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'));
  assert.deepEqual(pkg.exports['./ramps'], {
    types: './dist/ramps.d.ts',
    import: './dist/ramps.mjs',
    require: './dist/ramps.cjs',
  });
  assert.deepEqual(pkg.typesVersions['*'].ramps, ['dist/ramps.d.ts']);
});
