import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import type { Group } from "three";
// View-space studio reflections and antialiased grooves along a continuous trefoil.
const vertexShader = `
varying vec3 n,p;
varying vec2 st;
void main(){
 vec4 v=modelViewMatrix*vec4(position,1.);
 n=normalMatrix*normal;p=v.xyz;st=uv;
 gl_Position=projectionMatrix*v;
}`;
const fragmentShader = `
varying vec3 n,p;
varying vec2 st;
float band(float x,float w){return exp(-x*x/w);}
void main(){
 vec3 N=normalize(n);
 vec3 R=reflect(normalize(p),N);
 float t=smoothstep(-1.8,1.9,p.x-p.y*.65);
 vec3 hue=mix(vec3(.035,.76,1.),vec3(.62,.23,1.),t);
 float rim=pow(1.-abs(dot(N,normalize(p))),2.);
 float a=R.y+.37*R.x+.16*sin(R.z*5.);
 float key=band(a-.48,.05)+.68*band(a+.75,.025);
 float shine=band(a-.53,.003)+band(a+.8,.001);
 float v=st.y*54.;
 float groove=1.-smoothstep(.025,.085+fwidth(v)*.4,abs(fract(v)-.5));
 float wire=band(sin(18.85*st.y),.0035);
 float cut=band(sin(st.x*314.159),.035);
 vec3 c=vec3(.025,.045,.105)+hue*(.1+key*.94+rim*1.65)+shine*.68;
 c*=1.-.68*groove-.14*cut;
 c+=hue*(wire*1.25+.12*cut)+wire*.26;
 gl_FragColor=vec4(c,1.);
}`;
function Knot({ ready }: { ready: () => void }) {
  const group = useRef<Group>(null),
    time = useRef(0);
  useFrame(({ pointer }, dt) => {
    if (!time.current) ready();
    time.current += Math.min(dt, 0.05);
    const t = time.current,
      g = group.current;
    g.rotation.x +=
      (0.16 * Math.sin(t * 0.35) + pointer.y * 0.35 - g.rotation.x) * 0.05;
    g.rotation.y += (pointer.x * 0.38 - g.rotation.y) * 0.05;
    g.rotation.z = t * 0.085 + 0.45;
    g.position.y = Math.sin(t * 0.7) * 0.07;
  });
  return (
    <group ref={group}>
      <mesh>
        <torusKnotGeometry args={[1.48, 0.49, 320, 56, 2, 3]} />
        <shaderMaterial
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
        />
      </mesh>
    </group>
  );
}
export default function Core({ play }: { play: boolean }) {
  const [ready, set] = useState(false);
  return (
    <Canvas
      className={ready ? "rendered" : ""}
      frameloop={play ? "always" : "never"}
      camera={{ position: [0, 0, 9], fov: 40 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      fallback={<></>}
    >
      <Knot ready={() => set(true)} />
    </Canvas>
  );
}
