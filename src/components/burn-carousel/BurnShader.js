/**
 * Procedural GLSL Shaders for GPU-accelerated Burn Carousel transitions.
 * Uses 2D Simplex Noise + FBM for organic, irregular paper/film burn edges,
 * heat distortion, multi-band flame colors, and charred carbon edges.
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
    // 4 octaves on desktop, 2 on mobile for optimal frame pacing
    int octaves = uHighDetail > 0.5 ? 4 : 2;
    for (int i = 0; i < 4; i++) {
      if (i >= octaves) break;
      val += amp * snoise(p * freq);
      freq *= 2.05;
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

    // Idle state (no transition running)
    if (uProgress <= 0.0001) {
      gl_FragColor = texture2D(uTexCurrent, uvCurrent);
      return;
    }
    if (uProgress >= 0.9999) {
      gl_FragColor = texture2D(uTexNext, uvNext);
      return;
    }

    // Aspect-corrected distance from ignition point
    vec2 aspectScale = vec2(uContainerAspect, 1.0);
    float maxDist = length(max(uIgnition, 1.0 - uIgnition) * aspectScale) + 0.35;
    float dist = length((vUv - uIgnition) * aspectScale) / maxDist;

    // Animated organic FBM turbulence
    vec2 noiseCoord = vUv * 4.5 + vec2(0.0, -uTime * 0.28);
    float n1 = fbm(noiseCoord);
    float n2 = fbm(vUv * 11.0 + vec2(uTime * 0.15, -uTime * 0.45));
    float organicField = dist * 0.72 + (n1 * 0.34 + n2 * 0.12) - 0.18;

    // Progress threshold expands past all organic peaks
    float threshold = mix(-0.22, 1.18, uProgress);
    float diff = organicField - threshold;

    // Subtle heat-haze distortion just ahead of the burn front
    float heatZone = smoothstep(0.14, 0.0, abs(diff));
    vec2 heatOffset = vec2(
      snoise(vUv * 18.0 + uTime * 3.5),
      snoise(vUv * 18.0 - uTime * 2.8)
    ) * 0.008 * heatZone;

    vec4 colCurrent = texture2D(uTexCurrent, clamp(uvCurrent + heatOffset, 0.0, 1.0));
    vec4 colNext = texture2D(uTexNext, uvNext);

    // Charred darkening on the intact paper right before the flame
    float charBand = smoothstep(0.09, 0.02, diff);
    float ashNoise = fbm(vUv * 26.0);
    vec3 charredPaper = mix(colCurrent.rgb * 0.18, vec3(0.04, 0.03, 0.03), 0.75 + ashNoise * 0.25);
    vec3 outgoing = mix(colCurrent.rgb, charredPaper, charBand * 0.92);

    // Multi-band physical flame edge
    float outerRed = smoothstep(0.055, 0.018, abs(diff - 0.015));
    float midOrange = smoothstep(0.036, 0.006, abs(diff - 0.005));
    float innerYellow = smoothstep(0.022, 0.0, abs(diff + 0.004));
    float whiteCore = smoothstep(0.011, 0.0, abs(diff + 0.002));

    vec3 flameColor = vec3(0.0);
    flameColor += vec3(0.75, 0.10, 0.02) * outerRed * 1.15;
    flameColor += vec3(1.00, 0.42, 0.04) * midOrange * 1.45;
    flameColor += vec3(1.00, 0.86, 0.25) * innerYellow * 1.65;
    flameColor += vec3(1.00, 0.98, 0.90) * whiteCore * 1.85;

    // Progressive reveal of incoming image underneath
    float revealMask = smoothstep(0.012, -0.018, diff);
    vec3 blended = mix(outgoing, colNext.rgb, revealMask);

    // Add luminous flame & ember glow over the seam
    float emberSpark = step(0.84, snoise(vUv * 42.0 + uTime * 5.0)) * smoothstep(0.08, 0.0, abs(diff));
    blended += flameColor + vec3(1.0, 0.65, 0.15) * emberSpark * 1.4;

    gl_FragColor = vec4(clamp(blended, 0.0, 1.0), 1.0);
  }
`;
