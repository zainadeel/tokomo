// Runtime for the published `@ds-mo/tokens/ramps` entry point.
//
// The build serialises `createDataRamps` (and the OKLCH helpers it calls) into
// dist/ramps.{mjs,cjs} with Function.prototype.toString, next to the ramp data
// resolved from the shipped tokens. Keep this function self-contained: it may
// call only its own inner functions and the helpers listed in
// RUNTIME_HELPERS in ./data-ramps.mjs.
//
// Write it as ES2017: no `??`, `?.`, or other syntax that older webpack/babel
// pipelines (the d3 v1-era consumers this exists for) cannot parse.
//
// The rules it applies are specified in the `ramps` block of token-family:color.data
// in src/agent/token-families.agent.json and in docs/guidelines/color-generation.md §14.

import { fitOklchToP3Gamut, oklchToHex } from '../../tools/color-system/oklch-utils.mjs';

export function createDataRamps(data) {
  function fail(message) {
    throw new RangeError('@ds-mo/tokens/ramps: ' + message);
  }

  function assertTheme(theme) {
    if (data.themes.indexOf(theme) < 0) {
      fail('theme must be one of ' + data.themes.join(', ') + '; received ' + String(theme) + '.');
    }
  }

  function assertSteps(steps, max) {
    if (typeof steps !== 'number' || !Number.isInteger(steps) || steps < 1) {
      fail('steps must be a positive integer; received ' + String(steps) + '.');
    }
    if (steps > max) {
      fail(
        steps + ' steps exceeds the cap of ' + max + '. Adjacent steps would no longer be ' +
        'distinguishable; use a continuous scale between the ramp endpoints instead.',
      );
    }
  }

  function tonesOf(hue, theme) {
    const tones = data.tones[theme][hue];
    if (!tones) fail('no tones are defined for hue ' + hue + ' in ' + theme + '.');
    return tones;
  }

  function hexesOf(tones, names) {
    return names.map(function (name) { return tones[name].hex; });
  }

  // Equal OKLCH lightness steps between the `from` and `to` tones, ordered from
  // `from` (index 0). Endpoints are the tones' own values; inner stops take the
  // `innerChroma` tone's chroma at the family hue, fitted to Display P3, then
  // written as sRGB hex.
  function generate(tones, steps, rule) {
    const from = tones[rule.from];
    const to = tones[rule.to];
    const chroma = tones[rule.innerChroma].c;
    const out = [from.hex];
    for (let index = 1; index < steps - 1; index += 1) {
      const l = from.l + ((to.l - from.l) * index) / (steps - 1);
      const fitted = fitOklchToP3Gamut(l, chroma, tones.h);
      out.push(oklchToHex(fitted.l, fitted.c, fitted.h));
    }
    out.push(to.hex);
    return out;
  }

  function sequentialRamp(hue, steps, theme) {
    const spec = data.sequential;
    if (spec.hues.indexOf(hue) < 0) {
      fail('unknown sequential hue ' + String(hue) + '; expected one of ' + spec.hues.join(', ') + '.');
    }
    assertTheme(theme);
    assertSteps(steps, spec.maxSteps);
    const tones = tonesOf(hue, theme);
    const named = spec.tokenSteps[String(steps)];
    if (named) return hexesOf(tones, named);
    return generate(tones, steps, spec.generated);
  }

  function divergingRamp(palette, steps, theme) {
    const spec = data.diverging;
    const hues = spec.palettes[palette];
    if (!hues) {
      fail(
        'unknown diverging palette ' + String(palette) + '; expected one of ' +
        Object.keys(spec.palettes).join(', ') + '.',
      );
    }
    assertTheme(theme);
    assertSteps(steps, spec.maxSteps);
    if (steps % 2 === 0 || steps < 3) {
      fail('diverging ramps need an odd number of steps (3 or more) so one step is the midpoint.');
    }
    const armSteps = (steps - 1) / 2;
    const named = spec.tokenSteps[String(steps)];
    const arms = hues.map(function (hue) {
      const tones = tonesOf(hue, theme);
      return named ? hexesOf(tones, named) : generate(tones, armSteps, spec.generated);
    });
    // Each arm runs from its extreme toward the midpoint; the second arm is
    // mirrored so the ramp reads extreme → midpoint → opposite extreme.
    return arms[0].concat([data.neutral[theme].hex], arms[1].slice().reverse());
  }

  return { sequentialRamp: sequentialRamp, divergingRamp: divergingRamp };
}
