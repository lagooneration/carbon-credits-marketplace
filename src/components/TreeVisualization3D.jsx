import React, { useRef, useEffect } from 'react';
import { Canvas, useLoader, useFrame } from '@react-three/fiber';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';

// Individual 3D Tree Component with scale animation
function Tree3D({ position, isNewTree, onClick }) {
  const gltf = useLoader(GLTFLoader, '/models/tree.glb');
  const groupRef = useRef();
  const scaleRef = useRef(isNewTree ? 0 : 1);

  useEffect(() => {
    if (isNewTree) {
      scaleRef.current = 0;
      const startTime = Date.now();
      const duration = 600;

      const animateScale = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        scaleRef.current = easeProgress;

        if (progress < 1) {
          requestAnimationFrame(animateScale);
        }
      };

      requestAnimationFrame(animateScale);
    } else {
      scaleRef.current = 1;
    }
  }, [isNewTree]);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.scale.set(scaleRef.current, scaleRef.current, scaleRef.current);
    }
  });

  const handleClick = (e) => {
    e.stopPropagation();
    onClick?.();
  };

  return (
    <group
      ref={groupRef}
      position={position}
      onClick={handleClick}
    >
      <primitive object={gltf.scene.clone()} scale={[1, 1, 1]} />
    </group>
  );
}

// 3D Visualization Component
function TreeVisualization3D({ plantedTrees, onTreeClick }) {
  return (
    <div className="tree-visualization-3d">
      <Canvas
        camera={{ position: [0, 2, 5], fov: 50 }}
        style={{ width: '100%', height: '100%' }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 10]} intensity={0.8} />
        <pointLight position={[-10, 5, -10]} intensity={0.4} />
        
        {plantedTrees.map((tree, idx) => (
          <Tree3D
            key={`${idx}-${tree.timestamp}`}
            position={[
              (idx % 3) * 2 - 2,
              0,
              Math.floor(idx / 3) * 2 - 2,
            ]}
            isNewTree={tree.isNew}
            onClick={() => onTreeClick?.(idx)}
          />
        ))}

        {/* Ground plane */}
        <mesh position={[0, -0.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[10, 10]} />
          <meshStandardMaterial color="#8FBC8F" />
        </mesh>
      </Canvas>
    </div>
  );
}

export default TreeVisualization3D;
