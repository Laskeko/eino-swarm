precision highp float;
uniform vec2 u_resolution;
uniform float u_time;
uniform float u_light;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p = p * 2.02 + vec2(1.7, 9.2); a *= 0.5; }
  return v;
}
void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  float aspect = u_resolution.x / max(u_resolution.y, 1.0);
  vec2 st = (uv - 0.5) * vec2(aspect, 1.0);
  float t = u_time * 0.22;
  float q = fbm(st * 1.35 + vec2(t * 0.55, -t * 0.35));
  float r = fbm(st * 1.75 + vec2(q * 1.45 - t * 0.30, q * 1.15 + t * 0.45));
  float ribbon = smoothstep(0.24, 0.82, r);
  float glow = pow(smoothstep(0.32, 0.92, r), 2.0);
  float radial = exp(-dot(st * vec2(0.72, 0.95), st * vec2(0.72, 0.95)) * 1.15);

  // Dark mode: #040C1F obsidian + flowing #0066FF cobalt & #00E5FF cyan
  vec3 darkBase = vec3(0.016, 0.047, 0.122);
  vec3 darkCol = mix(darkBase, vec3(0.015, 0.120, 0.320), ribbon * 0.85);
  darkCol += vec3(0.000, 0.400, 1.000) * radial * (0.28 + 0.22 * q);
  darkCol += vec3(0.000, 0.898, 1.000) * glow * (0.34 * radial + 0.12);

  // Light mode: pure FOFA #FFFFFF white + subtle flowing cyan/cobalt silk refraction
  vec3 lightBase = vec3(0.992, 0.996, 1.000);
  vec3 lightIce = vec3(0.945, 0.974, 0.998);
  vec3 lightCobalt = vec3(0.895, 0.940, 1.000);
  vec3 lightCyan = vec3(0.870, 0.982, 0.996);
  vec3 lightCol = mix(lightBase, lightIce, ribbon * 0.78);
  lightCol = mix(lightCol, lightCobalt, radial * 0.22 * q);
  lightCol = mix(lightCol, lightCyan, glow * radial * 0.28);

  gl_FragColor = vec4(mix(darkCol, lightCol, u_light), 1.0);
}
