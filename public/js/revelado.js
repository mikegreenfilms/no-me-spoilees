// El acabado de la imagen (bordes suaves, brillo y color) en una sola pasada sobre la pantalla.
// Hace lo mismo que EffectComposer + OutputPass con la mitad de memoria de video: la escena se suaviza una vez y el brillo se calcula aparte, en chico.
import { THREE } from './base3d.js';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
const ALTO = 1200; // de acá para arriba el brillo no gana nada con más resolución: es un desenfoque
export class Revelado {
  constructor(r, e, cam, { aa = 4, brillo = true } = {}) {
    Object.assign(this, { r, e, cam }); this.rt = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, samples: aa }); this.b = brillo ? new UnrealBloomPass(new THREE.Vector2(256, 256), .5, .5, 1.5) : null;
    this.mat = new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, defines: brillo ? { BRILLO: '' } : {}, uniforms: { t: { value: this.rt.texture }, b: { value: this.b?.renderTargetsHorizontal[0].texture || null } }, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }',
      fragmentShader: 'uniform sampler2D t, b; varying vec2 v; void main(){ vec3 c = texture2D(t, v).rgb;\n#ifdef BRILLO\nc += texture2D(b, v).rgb;\n#endif\ngl_FragColor = vec4(c, 1.);\n#include <colorspace_fragment>\n}' }); this.q = new FullScreenQuad(this.mat); this.negro = new THREE.Color(0); this.cl = new THREE.Color();
  }
  medida(w, h) { if (this.rt.width === w && this.rt.height === h) return; this.rt.setSize(w, h); const k = Math.min(1, ALTO / Math.max(1, Math.min(w, h))); this.b?.setSize(Math.round(w * k), Math.round(h * k)); }
  dibuja() { const { r } = this; r.setRenderTarget(this.rt); r.render(this.e, this.cam); if (this.b) this.brilla(); r.setRenderTarget(null); this.q.render(r); }
  brilla() { // los mismos pasos de UnrealBloomPass, sin volver a escribir sobre la imagen grande
    const { r, b } = this, q = b._fsQuad, auto = r.autoClear, a = r.getClearAlpha(); r.getClearColor(this.cl); r.autoClear = false; r.setClearColor(this.negro, 0); const a_ = (rt, m) => { q.material = m; r.setRenderTarget(rt); r.clear(); q.render(r); };
    b.highPassUniforms.tDiffuse.value = this.rt.texture; b.highPassUniforms.luminosityThreshold.value = b.threshold; a_(b.renderTargetBright, b.materialHighPassFilter); let de = b.renderTargetBright;
    for (let i = 0; i < b.nMips; i++) { const m = b.separableBlurMaterials[i], u = m.uniforms; u.colorTexture.value = de.texture; u.direction.value = UnrealBloomPass.BlurDirectionX; a_(b.renderTargetsHorizontal[i], m); u.colorTexture.value = b.renderTargetsHorizontal[i].texture; u.direction.value = UnrealBloomPass.BlurDirectionY; a_(b.renderTargetsVertical[i], m); de = b.renderTargetsVertical[i]; }
    const c = b.compositeMaterial; c.uniforms.bloomStrength.value = b.strength; c.uniforms.bloomRadius.value = b.radius; c.uniforms.bloomTintColors.value = b.bloomTintColors; a_(b.renderTargetsHorizontal[0], c); r.setClearColor(this.cl, a); r.autoClear = auto;
  }
  suelta() { this.rt.dispose(); this.b?.dispose(); this.mat.dispose(); this.q.dispose(); }
}
