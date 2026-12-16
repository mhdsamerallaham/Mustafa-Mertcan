import { Effect } from 'postprocessing';
import { Uniform } from 'three';

const SPEED_STREAK_FRAGMENT = /* glsl */ `
  uniform float uVelocity;
  uniform float uTime;

  // 4x4 Bayer ordered dithering (pixelfx-inspired tactile touch on bright velocity streaks)
  float bayer4(vec2 p) {
    vec2 c = mod(floor(p), 4.0);
    int idx = int(c.x) + int(c.y) * 4;
    if (idx == 0) return 0.0 / 16.0;
    if (idx == 1) return 8.0 / 16.0;
    if (idx == 2) return 2.0 / 16.0;
    if (idx == 3) return 10.0 / 16.0;
    if (idx == 4) return 12.0 / 16.0;
    if (idx == 5) return 4.0 / 16.0;
    if (idx == 6) return 14.0 / 16.0;
    if (idx == 7) return 6.0 / 16.0;
    if (idx == 8) return 3.0 / 16.0;
    if (idx == 9) return 11.0 / 16.0;
    if (idx == 10) return 1.0 / 16.0;
    if (idx == 11) return 9.0 / 16.0;
    if (idx == 12) return 15.0 / 16.0;
    if (idx == 13) return 7.0 / 16.0;
    if (idx == 14) return 13.0 / 16.0;
    return 5.0 / 16.0;
  }

  void mainImage(const in vec4 inputColor, const in vec2 uv, out vec4 outputColor) {
    vec2 centered = uv - 0.5;
    float dist = length(centered);
    float vel = clamp(uVelocity, 0.0, 1.0);

    // Radial chromatic offset proportional to scroll velocity
    vec2 dir = normalize(centered + vec2(0.0001));
    float shift = vel * dist * 0.018;
    float r = texture2D(inputBuffer, uv + dir * shift).r;
    float g = inputColor.g;
    float b = texture2D(inputBuffer, uv - dir * shift).b;
    vec3 col = vec3(r, g, b);

    // Radial speed-streak lines along outer lens periphery
    float angle = atan(centered.y, centered.x);
    float rays = pow(abs(sin(angle * 28.0 + uTime * 3.0)), 14.0);
    float mask = smoothstep(0.24, 0.72, dist) * vel;
    float dither = step(bayer4(gl_FragCoord.xy * 0.5), rays * mask * 1.15);
    vec3 streakColor = vec3(0.18, 0.52, 0.88);
    col += streakColor * (rays * mask * 0.42 + dither * mask * 0.08);

    outputColor = vec4(col, inputColor.a);
  }
`;

export class SpeedStreakEffect extends Effect {
  constructor() {
    super('SpeedStreakEffect', SPEED_STREAK_FRAGMENT, {
      uniforms: new Map<string, Uniform<number>>([
        ['uVelocity', new Uniform(0)],
        ['uTime', new Uniform(0)],
      ]),
    });
  }

  public setVelocity(v: number, time: number) {
    const uVel = this.uniforms.get('uVelocity');
    const uTime = this.uniforms.get('uTime');
    if (uVel) uVel.value = v;
    if (uTime) uTime.value = time;
  }
}
