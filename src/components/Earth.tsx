import { useRef, useEffect } from 'react';
import { Sparkles, useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function Earth(){
  const { scene } = useGLTF('/models/source/Untitled.glb'); 
  const modelRef = useRef<THREE.Group>(null);

  // 1. Materyalleri Matlaştırma (Önceki adımda yaptığımız aynısı)
  useEffect(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        if (mesh.material) {
          const material = mesh.material as THREE.MeshStandardMaterial;
          material.roughness = 1;
          material.metalness = 0;
          material.envMapIntensity = 0;
          material.needsUpdate = true;
        }
      }
    });
  }, [scene]);

  // 2. Mouse Hareketi ile Dönüş
  useFrame((state) => {
    if (!modelRef.current) return;

    // --- AYARLAR ---
    const intensity = 0.5; // Dönüş hassasiyeti (Ne kadar dönecek?)
    const speed = 0.05;    // Yumuşaklık hızı (Daha düşük = Daha ağır çekim/yumuşak)

    // Mouse pozisyonunu al (-1 ile 1 arası değerler)
    const mouseX = state.mouse.x;
    const mouseY = state.mouse.y;

    // Hedeflenen açılar
    // Mouse sağa gidince model sağa dönsün (veya tersi için - ile çarp)
    const targetRotationY = mouseX * intensity; 
    
    // İstersen hafif yukarı/aşağı bakması için X eksenini de ekleyebilirsin:
    const targetRotationX = -mouseY * 0.2; // Dikey hareket daha az olsun

    // --- LERP (Yumuşak Geçiş) ---
    // Mevcut açıyı, hedef açıya yavaşça yaklaştırıyoruz
    modelRef.current.rotation.y = THREE.MathUtils.lerp(
      modelRef.current.rotation.y,
      targetRotationY,
      speed
    );

    // Hafif dikey eğim (X ekseni) için:
    // Başlangıç eğimi (0.3) + mouse etkisi
    modelRef.current.rotation.x = THREE.MathUtils.lerp(
      modelRef.current.rotation.x,
      0.3 + targetRotationX, // 0.3 varsayılan eğiklikti
      speed
    );
  });

  return (
    <>
      <primitive
        ref={modelRef}
        object={scene}
        scale={[3.3, 3.3, 3.3]}
        position={[0, -3.5, 0]}
        // rotation prop'unu buradan silebiliriz çünkü useFrame içinde kontrol ediyoruz
        // ama başlangıç pozisyonu için bırakabilirsin, useFrame hemen devralacaktır.
      />
      <Sparkles
        count={150}           // Parçacık sayısı
        scale={[8, 4, 4]}     // Yayılma alanı (Genişlik, Yükseklik, Derinlik)
        size={6}              // Parçacık boyutu
        speed={0.4}           // Yukarı çıkış hızı
        opacity={0.8}
        color="#fdb92a"       // Warkas Sarısı / Altın rengi
        position={[0, -1, 2]} // Dünyanın ön alt kısmından başlasın
      />
    </>
    
  );
};

useGLTF.preload('/models/source/Untitled.glb');

export default Earth;