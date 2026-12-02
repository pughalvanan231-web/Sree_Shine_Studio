import * as THREE from "three";

/**
 * Restrained, boundary-locked GPU particle simulation for BurnCarousel:
 *   Type 0: Tiny glowing embers (warm orange/gold sparks rising from the active rim)
 *   Type 1: Short-lived hot micro-sparks (bright yellow-white pinpoints)
 *   Type 2: Subtle translucent smoke wisps (soft, low-opacity volumetric-style fade)
 */
export class BurnParticles {
  constructor(maxParticles = 140) {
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
          if (vAlpha <= 0.005) discard;
          vec2 uv = gl_PointCoord - vec2(0.5);
          float d = length(uv);
          if (d > 0.5) discard;

          // Type 2: Ultra-subtle translucent smoke wisp
          if (vType > 1.5) {
            float soft = smoothstep(0.5, 0.0, d);
            gl_FragColor = vec4(vec3(0.32, 0.30, 0.29), pow(soft, 2.4) * vAlpha * 0.075);
            return;
          }

          // Type 1: Tiny hot micro-spark
          if (vType > 0.5) {
            float glow = pow(1.0 - d * 2.0, 2.5);
            vec3 col = mix(vec3(1.0, 0.72, 0.2), vec3(1.0, 0.97, 0.86), glow);
            gl_FragColor = vec4(col, glow * vAlpha);
            return;
          }

          // Type 0: Delicate glowing ember
          float glow = pow(1.0 - d * 2.0, 2.0);
          vec3 emberColor = mix(vec3(0.95, 0.28, 0.03), vec3(1.0, 0.78, 0.24), glow);
          gl_FragColor = vec4(emberColor, glow * vAlpha * 0.9);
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

  update(dt, progress, ignitionUv, seed = 1, containerAspect = 1.77) {
    const isBurning = progress > 0.04 && progress < 0.92;
    const spawnBudget = isBurning ? Math.max(2, Math.floor(this.maxParticles * 0.06)) : 0;
    let spawned = 0;

    // Match the shader's maxDist calculation so particles spawn directly on the active rim
    const maxX = Math.max(ignitionUv.x, 1 - ignitionUv.x) * containerAspect;
    const maxY = Math.max(ignitionUv.y, 1 - ignitionUv.y);
    const maxDist = Math.hypot(maxX, maxY) + 0.12;
    const threshold = -0.05 + 1.11 * progress;
    const targetDist = Math.max(0.01, (threshold / 0.84) * maxDist);

    for (let i = 0; i < this.maxParticles; i++) {
      if (this.lifetimes[i] > 0) {
        this.lifetimes[i] -= dt;
        const lifeRatio = Math.max(0, this.lifetimes[i] / this.maxLifetimes[i]);
        const pType = this.types[i];

        if (pType === 2) {
          // Smoke drifts slowly upward and gently expands
          this.positions[i * 3] += this.velocities[i * 3] * dt + Math.sin(lifeRatio * 4 + i) * 0.0006;
          this.positions[i * 3 + 1] += this.velocities[i * 3 + 1] * dt;
          this.sizes[i] += dt * 18;
          this.alphas[i] = Math.sin(lifeRatio * Math.PI) * 0.85;
        } else if (pType === 1) {
          // Hot micro-sparks
          this.positions[i * 3] += this.velocities[i * 3] * dt;
          this.positions[i * 3 + 1] += this.velocities[i * 3 + 1] * dt;
          this.alphas[i] = lifeRatio;
        } else {
          // Glowing embers rise with gentle turbulence
          this.velocities[i * 3 + 1] += 0.08 * dt;
          this.positions[i * 3] += this.velocities[i * 3] * dt + Math.sin(lifeRatio * 10 + i) * 0.001;
          this.positions[i * 3 + 1] += this.velocities[i * 3 + 1] * dt;
          this.alphas[i] = lifeRatio * (0.75 + 0.25 * Math.sin(lifeRatio * 16 + i));
        }
      } else if (spawned < spawnBudget) {
        spawned++;
        const angle = Math.random() * Math.PI * 2;
        const wobble = 1.0 + 0.12 * Math.sin(angle * 3 + seed * 4) + 0.06 * Math.cos(angle * 5);
        const r = targetDist * wobble;

        const uvX = ignitionUv.x + (Math.cos(angle) * r) / containerAspect;
        const uvY = ignitionUv.y + Math.sin(angle) * r;

        // Skip particles outside the visible frame
        if (uvX < 0 || uvX > 1 || uvY < 0 || uvY > 1) {
          this.alphas[i] = 0;
          continue;
        }

        this.positions[i * 3] = uvX * 2 - 1;
        this.positions[i * 3 + 1] = uvY * 2 - 1;
        this.positions[i * 3 + 2] = 0;

        // 65% Delicate Embers, 15% Hot Sparks, 20% Translucent Smoke
        const roll = Math.random();
        let pType = 0;
        if (roll > 0.8) pType = 2;
        else if (roll > 0.65) pType = 1;
        this.types[i] = pType;

        if (pType === 2) {
          this.velocities[i * 3] = (Math.random() - 0.5) * 0.04;
          this.velocities[i * 3 + 1] = 0.07 + Math.random() * 0.08;
          this.maxLifetimes[i] = 0.9 + Math.random() * 0.6;
          this.sizes[i] = 22 + Math.random() * 18;
        } else if (pType === 1) {
          this.velocities[i * 3] = (Math.random() - 0.5) * 0.24;
          this.velocities[i * 3 + 1] = 0.18 + Math.random() * 0.25;
          this.maxLifetimes[i] = 0.22 + Math.random() * 0.25;
          this.sizes[i] = 2 + Math.random() * 2.5;
        } else {
          this.velocities[i * 3] = (Math.random() - 0.5) * 0.1;
          this.velocities[i * 3 + 1] = 0.12 + Math.random() * 0.18;
          this.maxLifetimes[i] = 0.45 + Math.random() * 0.5;
          this.sizes[i] = 2.5 + Math.random() * 3.5;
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
