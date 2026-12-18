import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import { compileTokenProject } from '../scripts/lib/token-compiler.mjs';
import { buildRampData, rampSpecFromAgentSource } from '../scripts/lib/data-ramps.mjs';
import { createDataRamps } from '../scripts/lib/data-ramp-runtime.mjs';
import { fitOklchToP3Gamut, oklchToHex } from '../tools/color-system/oklch-utils.mjs';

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
const seqMax = spec.sequential.generated.maxSteps;
const seqTokenMax = Object.keys(spec.sequential.tokenSteps).length;

function tokenHex(cssName, theme) {
  const node = production.graph.byCssName.get(cssName);
  assert.ok(node, `${cssName} exists`);
  return node.values[theme].raw.hex.toUpperCase();
}

function tokenRamp(family, steps, theme) {
  return Array.from({ length: steps }, (_, index) => tokenHex(`--color-data-${family}-${steps}-${index + 1}`, theme));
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

test('1 to 4 sequential steps return the data-sequence token values exactly, in both themes', () => {
  for (const theme of THEMES) {
    for (let steps = 1; steps <= seqTokenMax; steps += 1) {
      assert.deepEqual(esm.sequentialRamp('blue', steps, theme), tokenRamp('sequence-blue', steps, theme), `${theme} ${steps}`);
    }
  }
});

test('3, 5, 7, and 9 diverging steps return the data-diverging token values exactly', () => {
  for (const theme of THEMES) {
    for (const steps of [3, 5, 7, 9]) {
      assert.deepEqual(
        esm.divergingRamp('blue-orange', steps, theme),
        tokenRamp('diverging-blue-orange', steps, theme),
        `${theme} ${steps}`,
      );
    }
  }
});

test('generated sequential ramps run from the strong token to the faint token', () => {
  for (const theme of THEMES) {
    const [strong, , , faint] = tokenRamp('sequence-blue', 4, theme);
    for (let steps = seqTokenMax + 1; steps <= seqMax; steps += 1) {
      const ramp = esm.sequentialRamp('blue', steps, theme);
      assert.equal(ramp.length, steps);
      assert.equal(ramp[0], strong, `${theme} ${steps} starts at strong`);
      assert.equal(ramp.at(-1), faint, `${theme} ${steps} ends at faint`);
    }
  }
});

test('generated inner stops sit at equal OKLCH lightness steps with the bold chroma, fitted to P3', () => {
  for (const theme of THEMES) {
    const tones = data.tones[theme].blue;
    for (let steps = seqTokenMax + 1; steps <= seqMax; steps += 1) {
      const ramp = esm.sequentialRamp('blue', steps, theme);
      for (let index = 1; index < steps - 1; index += 1) {
        const l = tones.strong.l + ((tones.faint.l - tones.strong.l) * index) / (steps - 1);
        const fitted = fitOklchToP3Gamut(l, tones.bold.c, tones.h);
        assert.equal(ramp[index], oklchToHex(fitted.l, fitted.c, fitted.h), `${theme} ${steps}[${index}]`);
      }
    }
  }
});

test('delivered lightness is monotonic and close to evenly spaced', () => {
  for (const theme of THEMES) {
    for (let steps = seqTokenMax + 1; steps <= seqMax; steps += 1) {
      const lightness = esm.sequentialRamp('blue', steps, theme).map(oklabL);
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

test('every ramp is uppercase six-digit sRGB hex', () => {
  for (const theme of THEMES) {
    for (let steps = 1; steps <= seqMax; steps += 1) {
      for (const hex of esm.sequentialRamp('blue', steps, theme)) assert.match(hex, HEX);
    }
    for (let steps = 3; steps <= esm.MAX_DIVERGING_STEPS; steps += 2) {
      const ramp = esm.divergingRamp('blue-orange', steps, theme);
      assert.equal(ramp.length, steps);
      for (const hex of ramp) assert.match(hex, HEX);
    }
  }
});

test('generated diverging arms use the sequential rule around the neutral midpoint', () => {
  for (const theme of THEMES) {
    const ramp = esm.divergingRamp('blue-orange', 11, theme);
    const blue = createDataRamps({ ...data, sequential: { ...data.sequential, hues: ['blue', 'orange'] } });
    assert.deepEqual(ramp.slice(0, 5), blue.sequentialRamp('blue', 5, theme));
    assert.equal(ramp[5], tokenHex('--color-data-diverging-blue-orange-9-5', theme));
    assert.deepEqual(ramp.slice(6), blue.sequentialRamp('orange', 5, theme).reverse());
  }
});

test('ramps are deterministic and return fresh arrays', () => {
  const first = esm.sequentialRamp('blue', 7, 'light');
  first[0] = '#000000';
  assert.deepEqual(esm.sequentialRamp('blue', 7, 'light'), esm.sequentialRamp('blue', 7, 'light'));
  assert.notEqual(esm.sequentialRamp('blue', 7, 'light')[0], '#000000');
  const tokens = esm.sequentialRamp('blue', 4, 'dark');
  tokens.pop();
  assert.equal(esm.sequentialRamp('blue', 4, 'dark').length, 4);
});

test('the ESM and CommonJS builds match the authored runtime', () => {
  for (const theme of THEMES) {
    for (let steps = 1; steps <= seqMax; steps += 1) {
      const expected = source.sequentialRamp('blue', steps, theme);
      assert.deepEqual(esm.sequentialRamp('blue', steps, theme), expected);
      assert.deepEqual(cjs.sequentialRamp('blue', steps, theme), expected);
    }
    for (let steps = 3; steps <= esm.MAX_DIVERGING_STEPS; steps += 2) {
      assert.deepEqual(cjs.divergingRamp('blue-orange', steps, theme), source.divergingRamp('blue-orange', steps, theme));
    }
  }
  assert.equal(cjs.MAX_SEQUENTIAL_STEPS, esm.MAX_SEQUENTIAL_STEPS);
});

test('the reference prototype endpoints hold for blue', () => {
  const light = esm.sequentialRamp('blue', 7, 'light');
  assert.equal(light[0], '#01345E');
  assert.equal(light.at(-1), '#D1E7FF');
  assert.equal(esm.sequentialRamp('blue', 7, 'dark').at(-1), '#12283E');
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
});

test('the shipped module is self-contained ES2017 for older bundlers', async () => {
  for (const file of ['ramps.mjs', 'ramps.cjs']) {
    const contents = await readFile(path.join(root, 'dist', file), 'utf8');
    assert.doesNotMatch(contents, /\?\?|\?\./, `${file} has no ?? or ?.`);
    assert.doesNotMatch(contents, /^\s*import\s|require\(/m, `${file} has no imports`);
  }
  const types = await readFile(path.join(root, 'dist/ramps.d.ts'), 'utf8');
  assert.match(types, /export declare function sequentialRamp\(hue: SequentialHue, steps: number, theme: DataRampTheme\): string\[\];/);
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
