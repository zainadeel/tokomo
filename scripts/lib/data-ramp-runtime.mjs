// Runtime for the published `@ds-mo/tokens/ramps` entry point.
//
// The build serialises `createDataRamps` (and the OKLCH helpers it calls) into
// dist/ramps.{mjs,cjs} with Function.prototype.toString, next to the ramp data
// resolved from the shipped tokens. Keep this function self-contained: it may
// call only its own inner functions and the helpers listed in
// RUNTIME_HELPERS in ./data-ramps.mjs.
//
// Write it as ES2017: no `??`, `?.`, or other syntax that older webpack/babel
// pipelines cannot parse.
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

  // `oklch` (the default) returns CSS oklch() strings; `hex` returns the sRGB
  // fallback for browsers without oklch() or for code that parses colours.
  function formatOf(options) {
    if (options === undefined || options === null) return 'oklch';
    if (typeof options !== 'object') fail('options must be an object such as { format: \'hex\' }.');
    const format = options.format === undefined ? 'oklch' : options.format;
    if (format !== 'oklch' && format !== 'hex') {
      fail('format must be \'oklch\' or \'hex\'; received ' + String(format) + '.');
    }
    return format;
  }

  // A stop is { css, hex }: `css` is the oklch() string, `hex` the same colour
  // clipped to sRGB.
  function pick(stop, format) {
    return format === 'hex' ? stop.hex : stop.css;
  }

  function namedStops(tones, names) {
    return names.map(function (name) { return tones[name]; });
  }

  function formatNumber(value) {
    return String(Number(value.toFixed(4)));
  }

  // Equal OKLCH lightness steps between the `from` and `to` tones, ordered from
  // `from` (index 0). Endpoints are the tones' own values. Inner stops take the
  // `innerChroma` tone's chroma at the family hue. Each inner stop is rounded the
  // way token names are (whole-percent L, chroma to 0.01): L is rounded first,
  // the chroma is fitted to Display P3 at that L, then floored to 0.01 so the
  // rounded stop stays in gamut. The hex fallback is that same rounded colour
  // clipped to sRGB.
  function generate(tones, steps, rule) {
    const from = tones[rule.from];
    const to = tones[rule.to];
    const chroma = tones[rule.innerChroma].c;
    const out = [from];
    for (let index = 1; index < steps - 1; index += 1) {
      const percent = Math.round((from.l + ((to.l - from.l) * index) / (steps - 1)) * 100);
      const fitted = fitOklchToP3Gamut(percent / 100, chroma, tones.h);
      const c = Math.floor(fitted.c * 100 + 1e-9) / 100;
      out.push({
        css: 'oklch(' + percent + '% ' + formatNumber(c) + ' ' + formatNumber(tones.h) + ')',
        hex: oklchToHex(percent / 100, c, tones.h),
      });
    }
    out.push(to);
    return out;
  }

  function sequentialRamp(hue, steps, theme, options) {
    const spec = data.sequential;
    if (spec.hues.indexOf(hue) < 0) {
      fail('unknown sequential hue ' + String(hue) + '; expected one of ' + spec.hues.join(', ') + '.');
    }
    assertTheme(theme);
    assertSteps(steps, spec.maxSteps);
    const format = formatOf(options);
    const tones = tonesOf(hue, theme);
    const named = spec.tokenSteps[String(steps)];
    const stops = named ? namedStops(tones, named) : generate(tones, steps, spec.generated);
    return stops.map(function (stop) { return pick(stop, format); });
  }

  function divergingRamp(palette, steps, theme, options) {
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
    const format = formatOf(options);
    const armSteps = (steps - 1) / 2;
    const named = spec.tokenSteps[String(steps)];
    const arms = hues.map(function (hue) {
      const tones = tonesOf(hue, theme);
      return named ? namedStops(tones, named) : generate(tones, armSteps, spec.generated);
    });
    // Each arm runs from its extreme toward the midpoint; the second arm is
    // mirrored so the ramp reads extreme → midpoint → opposite extreme.
    const stops = arms[0].concat([data.neutral[theme]], arms[1].slice().reverse());
    return stops.map(function (stop) { return pick(stop, format); });
  }

  return { sequentialRamp: sequentialRamp, divergingRamp: divergingRamp };
}
