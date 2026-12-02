/**
 * Photorealistic GLSL Shaders for BurnCarousel.
 * Implements domain-warped multi-octave FBM noise, localized burn-through holes,
 * edge curling/heat distortion, and a 5-layer physical burn boundary:
 *   1. White-hot ignition core
 *   2. Golden-yellow flame
 *   3. Deep orange flickering fire
 *   4. Dark red heat & glowing embers
 *   5. Charred black/brown ash edge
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

  // 2D Simplex Noise (Ashima / Ian McEwan MIT)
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
    int octaves = uHighDetail > 0.5 ? 5 : 3;
    for (int i = 0; i < 5; i++) {
      if (i >= octaves) break;
      val += amp * snoise(p * freq);
      freq *= 2.07;
      amp *= 0.5;
    }
    return val * 0.5 + 0.5;
  }

  // Preserves CSS object-fit: cover proportions inside WebGL quad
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

    vec2 aspectScale = vec2(uContainerAspect, 1.0);
    vec2 p = (vUv - uIgnition) * aspectScale;
    float maxDist = length(max(uIgnition, 1.0 - uIgnition) * aspectScale) + 0.45;
    float dist = length(p) / maxDist;

    // Domain warping for branching flame tongues & nonuniform burn speed
    vec2 seedOffset = vec2(uSeed * 13.7, uSeed * 7.3);
    vec2 warp = vec2(
      fbm(vUv * 3.2 + seedOffset + vec2(0.0, -uTime * 0.22)),
      fbm(vUv * 3.2 + seedOffset + vec2(5.2, -uTime * 0.31))
    ) - 0.5;

    float macroNoise = fbm(vUv * 4.2 + warp * 1.15 + seedOffset);
    float fineNoise = fbm(vUv * 15.0 + warp * 0.8 - vec2(0.0, uTime * 0.55));
    float pinholeNoise = fbm(vUv * 9.5 + seedOffset * 1.7);

    // Combine distance with multi-scale warped noise + localized burn-through holes
    float holeBias = smoothstep(0.35, 0.85, uProgress) * (1.0 - pinholeNoise) * 0.16;
    float burnField = dist * 0.64 + macroNoise * 0.38 + fineNoise * 0.14 - holeBias - 0.16;

    // Progression threshold from immediate ignition spot (0%) to complete destruction (100%)
    float threshold = mix(-0.02, 1.12, uProgress);
    float diff = burnField - threshold;

    // Subtle physical paper curling & heat-haze distortion near the flame edge
    float edgeProximity = smoothstep(0.14, 0.0, abs(diff));
    vec2 curlOffset = warp * 0.018 * smoothstep(0.11, 0.0, diff) * step(0.0, diff);
    vec2 heatShimmer = vec2(
      snoise(vUv * 24.0 + uTime * 4.5),
      snoise(vUv * 24.0 - uTime * 3.8)
    ) * 0.0055 * edgeProximity;

    vec4 colCurrent = texture2D(uTexCurrent, clamp(uvCurrent + curlOffset + heatShimmer, 0.0, 1.0));
    vec4 colNext = texture2D(uTexNext, uvNext);

    // LAYER 5: Charred black & dark brown paper edge with ash texture
    float ashGrain = fbm(vUv * 34.0 + seedOffset);
    float brownScorch = smoothstep(0.13, 0.055, diff);
    float blackChar = smoothstep(0.068, 0.022, diff);
    vec3 scorchedTint = mix(colCurrent.rgb, colCurrent.rgb * vec3(0.45, 0.26, 0.14), brownScorch * 0.85);
    vec3 charColor = mix(vec3(0.07, 0.04, 0.02), vec3(0.015, 0.012, 0.012), ashGrain);
    vec3 outgoing = mix(scorchedTint, charColor, blackChar * 0.96);

    // Subtle flicker multiplier for live fire variation
    float flicker = 0.86 + 0.28 * snoise(vUv * 12.0 + vec2(uTime * 6.0, -uTime * 8.0));

    // LAYER 4: Deep red heat & glowing ember boundary
    float redHeat = smoothstep(0.058, 0.016, abs(diff - 0.018));
    // LAYER 3: Deep orange fire
    float orangeFire = smoothstep(0.036, 0.006, abs(diff - 0.007));
    // LAYER 2: Golden-yellow flame contour
    float yellowFlame = smoothstep(0.020, 0.0, abs(diff + 0.002));
    // LAYER 1: White-hot localized ignition core
    float whiteCore = smoothstep(0.009, 0.0, abs(diff + 0.001)) * (0.75 + 0.45 * fineNoise);

    vec3 flame = vec3(0.0);
    flame += vec3(0.68, 0.07, 0.01) * redHeat * 1.2;
    flame += vec3(1.00, 0.38, 0.02) * orangeFire * 1.55 * flicker;
    flame += vec3(1.00, 0.84, 0.20) * yellowFlame * 1.75 * flicker;
    flame += vec3(1.00, 0.98, 0.92) * whiteCore * 2.0;

    // Scattered micro-sparks embedded in the char & red heat band
    float sparkMask = step(0.87, snoise(vUv * 55.0 + vec2(uTime * 4.2, -uTime * 6.5)));
    float sparkZone = smoothstep(0.09, 0.01, abs(diff - 0.02));
    flame += vec3(1.0, 0.72, 0.22) * sparkMask * sparkZone * 1.6;

    // Progressive reveal of the incoming image underneath
    float revealMask = smoothstep(0.008, -0.018, diff);
    vec3 blended = mix(outgoing, colNext.rgb, revealMask);
    blended += flame;

    gl_FragColor = vec4(clamp(blended, 0.0, 1.0), 1.0);
  }
`;
