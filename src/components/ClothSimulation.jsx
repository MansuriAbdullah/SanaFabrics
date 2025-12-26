import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader = `
uniform float uTime;
varying vec2 vUv;
varying float vElevation;

void main() {
  vUv = uv;

  vec4 modelPosition = modelMatrix * vec4(position, 1.0);

  float elevation = sin(modelPosition.x * 0.5 - uTime * 0.4) * 0.2
                  + sin(modelPosition.y * 0.3 - uTime * 0.2) * 0.2;

  modelPosition.y += elevation;
  
  vElevation = elevation;

  vec4 viewPosition = viewMatrix * modelPosition;
  vec4 projectedPosition = projectionMatrix * viewPosition;

  gl_Position = projectedPosition;
}
`;

const fragmentShader = `
uniform vec3 uColor;
varying float vElevation;

void main() {
  float alpha = 0.8 + vElevation * 0.2;
  vec3 color = uColor + vElevation * 0.1;
  gl_FragColor = vec4(color, 1.0);
}
`;

const ClothSimulation = () => {
  const mesh = useRef();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor: { value: new THREE.Color('#E6D2B5') } // Gold Beige
    }),
    []
  );

  useFrame((state) => {
    const { clock } = state;
    if (mesh.current) {
      mesh.current.material.uniforms.uTime.value = clock.getElapsedTime();
    }
  });

  return (
    <mesh ref={mesh} rotation={[-Math.PI / 2.5, 0, 0]} position={[0, -1, 0]}>
      <planeGeometry args={[10, 10, 64, 64]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
        // wireframe
        side={THREE.DoubleSide}
      />
    </mesh>
  );
};

export default ClothSimulation;
