import * as THREE from "three";

/**
 * Reusable GPU-friendly glowing ember particle system for BurnCarousel.
 * Pre-allocates Float32Array buffers to avoid per-frame GC allocations.
 */
export class BurnParticles {
  constructor(maxParticles = 120) {
    this.maxParticles = maxParticles;
    this.positions = new Float32Array(maxParticles * 3);
    this.velocities = new Float32Array(maxParticles * 3);
    this.lifetimes = new Float32Array(maxParticles);
    this.maxLifetimes = new Float32Array(maxParticles);
    this.sizes = new Float32Array(maxParticles);
    this.alphas = new Float32Array(maxParticles);

    this.geometry = new THREE.BufferGeometry();
    this.geometry.setAttribute("position", new THREE.BufferAttribute(this.positions, 3));
    this.geometry.setAttribute("aSize", new THREE.BufferAttribute(this.sizes, 1));
    this.geometry.setAttribute("aAlpha", new THREE.BufferAttribute(this.alphas, 1));

    this.material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      },
      vertexShader: /* glsl */ `
        attribute float aSize;
        attribute float aAlpha;
        varying float vAlpha;
        uniform float uPixelRatio;
        void main() {
          vAlpha = aAlpha;
          gl_Position = vec4(position, 1.0);
          gl_PointSize = aSize * uPixelRatio;
        }
      `,
      fragmentShader: /* glsl */ `
        varying float vAlpha;
        void main() {
          if (vAlpha <= 0.01) discard;
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float glow = pow(1.0 - d * 2.0, 1.8);
          vec3 emberColor = mix(vec3(1.0, 0.32, 0.02), vec3(1.0, 0.88, 0.35), glow);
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
      this.positions[i * 3] = 0;
      this.positions[i * 3 + 1] = -2;
      this.positions[i * 3 + 2] = 0;
    }
    this.geometry.attributes.position.needsUpdate = true;
    this.geometry.attributes.aSize.needsUpdate = true;
    this.geometry.attributes.aAlpha.needsUpdate = true;
  }

  /**
   * Emits embers around the expanding burn ring during an active transition.
   */
  update(dt, progress, ignitionUv) {
    const isBurning = progress > 0.02 && progress < 0.94;
    const spawnBudget = isBurning ? Math.max(2, Math.floor(this.maxParticles * 0.08)) : 0;
    let spawned = 0;

    for (let i = 0; i < this.maxParticles; i++) {
      if (this.lifetimes[i] > 0) {
        this.lifetimes[i] -= dt;
        const lifeRatio = Math.max(0, this.lifetimes[i] / this.maxLifetimes[i]);

        // Upward drift + subtle horizontal flicker
        this.positions[i * 3] += this.velocities[i * 3] * dt + Math.sin(lifeRatio * 12 + i) * 0.0012;
        this.positions[i * 3 + 1] += this.velocities[i * 3 + 1] * dt;
        this.alphas[i] = lifeRatio * 0.95;
      } else if (spawned < spawnBudget) {
        spawned++;
        const angle = Math.random() * Math.PI * 2;
        const radius = progress * (0.75 + Math.random() * 0.45);
        const uvX = ignitionUv.x + Math.cos(angle) * radius * 0.7;
        const uvY = ignitionUv.y + Math.sin(angle) * radius * 0.7;

        // Convert UV [0..1] to NDC [-1..1]
        this.positions[i * 3] = uvX * 2 - 1;
        this.positions[i * 3 + 1] = uvY * 2 - 1;
        this.positions[i * 3 + 2] = 0;

        this.velocities[i * 3] = (Math.random() - 0.5) * 0.14;
        this.velocities[i * 3 + 1] = 0.16 + Math.random() * 0.28;
        this.velocities[i * 3 + 2] = 0;

        const maxL = 0.45 + Math.random() * 0.55;
        this.maxLifetimes[i] = maxL;
        this.lifetimes[i] = maxL;
        this.sizes[i] = 4 + Math.random() * 7;
        this.alphas[i] = 1.0;
      } else {
        this.alphas[i] = 0;
      }
    }

    this.geometry.attributes.position.needsUpdate = true;
    this.geometry.attributes.aSize.needsUpdate = true;
    this.geometry.attributes.aAlpha.needsUpdate = true;
  }

  dispose() {
    this.geometry.dispose();
    this.material.dispose();
  }
}
