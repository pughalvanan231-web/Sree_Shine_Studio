/**
 * Photorealistic Photographic-Film / Paper Burn Shader.
 * Uses a coherent distance-dominant FBM field so the burn front expands
 * cleanly from the ignition point with a razor-thin carbonized char edge,
 * delicate glowing combustion rim, localized white-hot micro-spots, and
 * zero lightning artifacts or blotches over intact regions.
 */

export const BURN_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

export const BURN_FRAGMENT_SHADER = /* glsl */ `
  precision highp float;

  varying vec2 vUv;

  uniform sampler2D uTexCurrent;
  uniform sampler2D uTexNext;
  uniform float uProgress;
  uniform float uTime;
  uniform float uSeed;
  uniform vec2 uIgnition;
  uniform float uContainerAspect;
  uniform float uCurrentAspect;
  uniform float uNextAspect;
  uniform float uHighDetail;

  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec2 mod289(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec3 permute(vec3 x) { return mod289(((x * 34.0) + 1.0) * x); }

  float snoise(vec2 v) {
    const vec4 C = vec4(
      0.211324865405187,
      0.366025403784439,
     -0.577350269189626,
      0.024390243902439
    );
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = mod289(i);
    vec3 p = permute(permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m;
    m = m * m;
    vec3 x = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x) - 0.5;
    vec3 ox = floor(x + 0.5);
    vec3 a0 = x - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x  = a0.x * x0.x + h.x * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g);
  }

  float fbm(vec2 p) {
    float val = 0.0;
    float amp = 0.5;
    float freq = 1.0;
    int octaves = uHighDetail > 0.5 ? 4 : 3;
    for (int i = 0; i < 4; i++) {
      if (i >= octaves) break;
      val += amp * snoise(p * freq);
      freq *= 2.03;
      amp *= 0.5;
    }
    return val * 0.5 + 0.5;
  }

  vec2 getCoverUv(vec2 uv, float texAspect, float boxAspect) {
    vec2 scale = vec2(1.0);
    if (texAspect > boxAspect) {
      scale.x = boxAspect / texAspect;
    } else {
      scale.y = texAspect / boxAspect;
    }
    return (uv - 0.5) * scale + 0.5;
  }

  void main() {
    vec2 uvCurrent = getCoverUv(vUv, uCurrentAspect, uContainerAspect);
    vec2 uvNext = getCoverUv(vUv, uNextAspect, uContainerAspect);

    if (uProgress <= 0.0001) {
      gl_FragColor = texture2D(uTexCurrent, uvCurrent);
      return;
    }
    if (uProgress >= 0.9999) {
      gl_FragColor = texture2D(uTexNext, uvNext);
      return;
    }

    // Aspect-corrected radial distance from user ignition point
    vec2 aspectScale = vec2(uContainerAspect, 1.0);
    vec2 p = (vUv - uIgnition) * aspectScale;
    float maxDist = length(max(uIgnition, 1.0 - uIgnition) * aspectScale) + 0.12;
    float dist = length(p) / maxDist;

    // Gentle, connected organic noise (no lightning spikes or disconnected blobs)
    vec2 seedVec = vec2(uSeed * 9.1, uSeed * 4.7);
    float macroShape = fbm(p * 2.6 + seedVec);
    float edgeTooth = fbm(p * 11.5 + seedVec * 1.4 - vec2(0.0, uTime * 0.12));

    // Coherent burn field: radial progression + organic paper grain
    float burnField = dist * 0.84 + (macroShape - 0.5) * 0.24 + (edgeTooth - 0.5) * 0.045;

    // Optional subtle secondary burn-through holes strictly near the advancing front
    float holeField = fbm(p * 4.2 + seedVec * 2.1);
    float nearFront = smoothstep(0.28, 0.0, max(0.0, dist - uProgress * 0.95));
    float secondaryHole = smoothstep(0.74, 0.86, holeField) * nearFront * smoothstep(0.2, 0.7, uProgress) * 0.09;
    burnField -= secondaryHole;

    float threshold = mix(-0.05, 1.06, uProgress);
    float diff = burnField - threshold;

    // Subtle localized edge curl only along the 0.024 char rim
    float curlMask = smoothstep(0.024, 0.0, diff) * step(0.0, diff);
    vec2 curlOffset = vec2(macroShape - 0.5, edgeTooth - 0.5) * 0.005 * curlMask;

    vec4 colCurrent = texture2D(uTexCurrent, clamp(uvCurrent + curlOffset, 0.0, 1.0));
    vec4 colNext = texture2D(uTexNext, uvNext);

    // 1. Clean intact outgoing photo vs revealed incoming photo
    float revealMask = smoothstep(0.003, -0.004, diff);

    // 2. Delicate carbonized char edge (0.003 .. 0.026) — zero blotches on intact photo
    float brownScorch = smoothstep(0.026, 0.009, diff) * (1.0 - revealMask);
    float blackChar = smoothstep(0.013, 0.003, diff) * (1.0 - revealMask);
    float ashTex = fbm(p * 45.0 + seedVec);

    vec3 scorchedPhoto = mix(colCurrent.rgb, colCurrent.rgb * vec3(0.42, 0.24, 0.12), brownScorch * 0.85);
    vec3 carbonEdge = mix(vec3(0.08, 0.045, 0.025), vec3(0.018, 0.015, 0.014), ashTex);
    vec3 outgoing = mix(scorchedPhoto, carbonEdge, blackChar * 0.96);

    // 3. Razor-thin glowing combustion boundary (0.0 .. 0.007)
    float hotVariation = 0.55 + 0.65 * fbm(p * 18.0 + vec2(uTime * 1.4, -uTime * 1.8));
    float rimGlow = smoothstep(0.0075, 0.001, abs(diff - 0.0022)) * hotVariation;
    float hotSpot = smoothstep(0.0032, 0.0, abs(diff - 0.0012)) * smoothstep(0.62, 0.92, edgeTooth + 0.25 * sin(uTime * 4.0 + p.x * 20.0));

    // Fade flame out smoothly at the very end (95-100%)
    float endFade = smoothstep(1.0, 0.92, uProgress);

    vec3 emberColor = mix(vec3(0.85, 0.22, 0.02), vec3(1.0, 0.62, 0.12), rimGlow);
    vec3 flame = (emberColor * rimGlow * 1.25 + vec3(1.0, 0.94, 0.72) * hotSpot * 1.35) * endFade;

    vec3 finalCol = mix(outgoing, colNext.rgb, revealMask) + flame;
    gl_FragColor = vec4(clamp(finalCol, 0.0, 1.0), 1.0);
  }
`;
