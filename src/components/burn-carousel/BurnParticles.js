import * as THREE from "three";

/**
 * Multi-type GPU particle simulation for BurnCarousel:
 *   Type 0: Glowing embers (orange/yellow sparks rising with turbulence)
 *   Type 1: Hot sparks (fast, bright white-yellow short-lived bursts)
 *   Type 2: Black ash fragments (dark fluttering particles drifting & falling)
 *   Type 3: Subtle smoke wisps (soft low-opacity rising & expanding puffs)
 *
 * All particles originate along the active burning boundary.
 */
export class BurnParticles {
  constructor(maxParticles = 200) {
    this.maxParticles = maxParticles;
    this.positions = new Float32Array(maxParticles * 3);
    this.velocities = new Float32Array(maxParticles * 3);
    this.lifetimes = new Float32Array(maxParticles);
    this.maxLifetimes = new Float32Array(maxParticles);
    this.sizes = new Float32Array(maxParticles);
    this.alphas = new Float32Array(maxParticles);
    this.types = new Float32Array(maxParticles);

    this.geometry = new THREE.BufferGeometry();
    this.geometry.setAttribute("position", new THREE.BufferAttribute(this.positions, 3));
    this.geometry.setAttribute("aSize", new THREE.BufferAttribute(this.sizes, 1));
    this.geometry.setAttribute("aAlpha", new THREE.BufferAttribute(this.alphas, 1));
    this.geometry.setAttribute("aType", new THREE.BufferAttribute(this.types, 1));

    this.material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      uniforms: {
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      },
      vertexShader: /* glsl */ `
        attribute float aSize;
        attribute float aAlpha;
        attribute float aType;
        varying float vAlpha;
        varying float vType;
        uniform float uPixelRatio;
        void main() {
          vAlpha = aAlpha;
          vType = aType;
          gl_Position = vec4(position, 1.0);
          gl_PointSize = aSize * uPixelRatio;
        }
      `,
      fragmentShader: /* glsl */ `
        varying float vAlpha;
        varying float vType;
        void main() {
          if (vAlpha <= 0.008) discard;
          vec2 uv = gl_PointCoord - vec2(0.5);
          float d = length(uv);
          if (d > 0.5) discard;

          // Type 3: Soft smoke wisp
          if (vType > 2.5) {
            float soft = smoothstep(0.5, 0.0, d);
            gl_FragColor = vec4(vec3(0.28, 0.25, 0.24), soft * soft * vAlpha * 0.22);
            return;
          }

          // Type 2: Irregular dark ash fragment
          if (vType > 1.5) {
            float edge = smoothstep(0.45, 0.15, d + abs(uv.x * uv.y) * 0.8);
            gl_FragColor = vec4(vec3(0.06, 0.05, 0.05), edge * vAlpha * 0.85);
            return;
          }

          // Type 1: Hot bright white-yellow spark
          if (vType > 0.5) {
            float glow = pow(1.0 - d * 2.0, 2.2);
            vec3 col = mix(vec3(1.0, 0.72, 0.15), vec3(1.0, 0.98, 0.9), glow);
            gl_FragColor = vec4(col, glow * vAlpha);
            return;
          }

          // Type 0: Glowing orange-yellow ember
          float glow = pow(1.0 - d * 2.0, 1.7);
          vec3 emberColor = mix(vec3(0.95, 0.25, 0.02), vec3(1.0, 0.82, 0.22), glow);
          gl_FragColor = vec4(emberColor, glow * vAlpha);
        }
      `,
    });

    this.points = new THREE.Points(this.geometry, this.material);
    this.points.frustumCulled = false;
    this.reset();
  }

  reset() {
    for (let i = 0; i < this.maxParticles; i++) {
      this.lifetimes[i] = 0;
      this.maxLifetimes[i] = 1;
      this.alphas[i] = 0;
      this.sizes[i] = 0;
      this.types[i] = 0;
      this.positions[i * 3] = 0;
      this.positions[i * 3 + 1] = -2;
      this.positions[i * 3 + 2] = 0;
    }
    this.geometry.attributes.position.needsUpdate = true;
    this.geometry.attributes.aSize.needsUpdate = true;
    this.geometry.attributes.aAlpha.needsUpdate = true;
    this.geometry.attributes.aType.needsUpdate = true;
  }

  update(dt, progress, ignitionUv, seed = 1) {
    const isBurning = progress > 0.03 && progress < 0.93;
    const spawnBudget = isBurning ? Math.max(3, Math.floor(this.maxParticles * 0.09)) : 0;
    let spawned = 0;

    for (let i = 0; i < this.maxParticles; i++) {
      if (this.lifetimes[i] > 0) {
        this.lifetimes[i] -= dt;
        const lifeRatio = Math.max(0, this.lifetimes[i] / this.maxLifetimes[i]);
        const pType = this.types[i];

        if (pType === 3) {
          // Smoke rises slowly and expands
          this.positions[i * 3] += this.velocities[i * 3] * dt + Math.sin(lifeRatio * 5 + i) * 0.0008;
          this.positions[i * 3 + 1] += this.velocities[i * 3 + 1] * dt;
          this.sizes[i] += dt * 16;
          this.alphas[i] = Math.sin(lifeRatio * Math.PI) * 0.75;
        } else if (pType === 2) {
          // Ash tumbles and drifts downward/sideways
          this.velocities[i * 3 + 1] -= 0.18 * dt;
          this.positions[i * 3] += this.velocities[i * 3] * dt + Math.cos(lifeRatio * 10 + i) * 0.0018;
          this.positions[i * 3 + 1] += this.velocities[i * 3 + 1] * dt;
          this.alphas[i] = lifeRatio * 0.9;
        } else if (pType === 1) {
          // Hot sparks accelerate rapidly and flicker
          this.positions[i * 3] += this.velocities[i * 3] * dt;
          this.positions[i * 3 + 1] += this.velocities[i * 3 + 1] * dt;
          this.alphas[i] = lifeRatio * (0.7 + 0.3 * Math.sin(lifeRatio * 24 + i));
        } else {
          // Glowing embers rise with buoyancy
          this.velocities[i * 3 + 1] += 0.12 * dt;
          this.positions[i * 3] += this.velocities[i * 3] * dt + Math.sin(lifeRatio * 14 + i) * 0.0014;
          this.positions[i * 3 + 1] += this.velocities[i * 3 + 1] * dt;
          this.alphas[i] = lifeRatio * (0.78 + 0.22 * Math.sin(lifeRatio * 18 + i));
        }
      } else if (spawned < spawnBudget) {
        spawned++;
        // Sample along an irregular organic boundary matching the shader progress
        const angle = Math.random() * Math.PI * 2;
        const organicWobble =
          0.82 +
          0.24 * Math.sin(angle * 3 + seed * 5) +
          0.14 * Math.cos(angle * 7 - progress * 4);
        const radius = progress * 0.95 * organicWobble;

        const uvX = Math.min(1, Math.max(0, ignitionUv.x + Math.cos(angle) * radius * 0.65));
        const uvY = Math.min(1, Math.max(0, ignitionUv.y + Math.sin(angle) * radius * 0.65));

        this.positions[i * 3] = uvX * 2 - 1;
        this.positions[i * 3 + 1] = uvY * 2 - 1;
        this.positions[i * 3 + 2] = 0;

        // Weighted particle type selection: 45% Ember, 20% Hot Spark, 20% Black Ash, 15% Smoke
        const roll = Math.random();
        let pType = 0;
        if (roll > 0.85) pType = 3;
        else if (roll > 0.65) pType = 2;
        else if (roll > 0.45) pType = 1;
        this.types[i] = pType;

        if (pType === 3) {
          this.velocities[i * 3] = (Math.random() - 0.5) * 0.06;
          this.velocities[i * 3 + 1] = 0.08 + Math.random() * 0.1;
          this.maxLifetimes[i] = 0.9 + Math.random() * 0.7;
          this.sizes[i] = 18 + Math.random() * 16;
        } else if (pType === 2) {
          this.velocities[i * 3] = (Math.random() - 0.5) * 0.18;
          this.velocities[i * 3 + 1] = 0.04 + Math.random() * 0.1;
          this.maxLifetimes[i] = 0.65 + Math.random() * 0.6;
          this.sizes[i] = 3.5 + Math.random() * 4.5;
        } else if (pType === 1) {
          this.velocities[i * 3] = (Math.random() - 0.5) * 0.42;
          this.velocities[i * 3 + 1] = 0.25 + Math.random() * 0.4;
          this.maxLifetimes[i] = 0.25 + Math.random() * 0.3;
          this.sizes[i] = 3 + Math.random() * 4;
        } else {
          this.velocities[i * 3] = (Math.random() - 0.5) * 0.16;
          this.velocities[i * 3 + 1] = 0.14 + Math.random() * 0.26;
          this.maxLifetimes[i] = 0.5 + Math.random() * 0.6;
          this.sizes[i] = 4.5 + Math.random() * 6.5;
        }

        this.lifetimes[i] = this.maxLifetimes[i];
        this.alphas[i] = 1.0;
      } else {
        this.alphas[i] = 0;
      }
    }

    this.geometry.attributes.position.needsUpdate = true;
    this.geometry.attributes.aSize.needsUpdate = true;
    this.geometry.attributes.aAlpha.needsUpdate = true;
    this.geometry.attributes.aType.needsUpdate = true;
  }

  dispose() {
    this.geometry.dispose();
    this.material.dispose();
  }
}
