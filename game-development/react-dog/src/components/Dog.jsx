import * as THREE from "three";
import {
  OrbitControls,
  useGLTF,
  useTexture,
  useAnimations,
} from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useEffect } from "react";
const Dog = () => {
  const model = useGLTF("./models/dog.drc.glb");

  useThree(({ camera, gl }) => {
    camera.position.z = 0.8;
    gl.toneMapping = THREE.ReinhardToneMapping;
    gl.outputColorSpace = THREE.SRGBColorSpace;
  });

  const { actions } = useAnimations(model.animations, model.scene);

  useEffect(() => {
    actions["Take 001"].play();
  }, [actions]);

  const [normalMap, sampleMatcap] = useTexture([
    "/dog_normals.jpeg",
    "/matcap/mat-2.png",
  ]).map((texture) => {
    texture.flipY = false;
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  });

  const [branchMap, branchNormalMap] = useTexture([
    "/branches_diffuse.jpeg",
    "/branches_normals.jpeg",
  ]).map((texture) => {
    texture.flipY = true;
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  });

  const dogMaterial = new THREE.MeshMatcapMaterial({
    normalMap: normalMap,
    matcap: sampleMatcap,
  });

  const branchMaterial = new THREE.MeshStandardMaterial({
    map: branchMap,
    normalMap: branchNormalMap,
  });

  model.scene.traverse((child) => {
    if (child.name.includes("DOG")) {
      child.material = dogMaterial;
    }
    if (child.name.includes("BRANCH")) {
      child.material = branchMaterial;
    }
  });
  return (
    <>
      <primitive
        object={model.scene}
        position={[0.2, -0.5, 0]}
        rotation={[0, Math.PI / 6, 0]}
      />
      <directionalLight position={[0, 5, 5]} color="white" intensity={10} />
      <OrbitControls />
    </>
  );
};

export default Dog;
