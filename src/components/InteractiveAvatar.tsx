import { useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, PerspectiveCamera, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

const AvatarModel = () => {
    const { mouse } = useThree();
    const groupRef = useRef<THREE.Group>(null);
    const headRef = useRef<THREE.Mesh>(null);
    const armRef = useRef<THREE.Mesh>(null);
    const eyesRef = useRef<THREE.Group>(null);

    // Blinking state
    const [blink, setBlink] = useState(false);

    useFrame((state) => {
        if (!groupRef.current || !headRef.current || !armRef.current || !eyesRef.current) return;

        // Blinking logic: random interval blink
        const time = state.clock.getElapsedTime();
        if (Math.sin(time * 2) > 0.98) {
            setBlink(true);
        } else if (setBlink) {
            setBlink(false);
        }

        // Close eyes during blink
        eyesRef.current.scale.y = blink ? 0.1 : 1;

        // Head tracking
        const targetHeadRotation = new THREE.Euler(
            -mouse.y * 0.5,
            mouse.x * 0.5,
            0
        );
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, targetHeadRotation.x, 0.1);
        headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetHeadRotation.y, 0.1);

        // Arm pointing tracking
        const targetArmRotation = new THREE.Euler(
            -Math.PI / 2 - mouse.y * 0.5,
            0,
            mouse.x * 1.5
        );
        armRef.current.rotation.x = THREE.MathUtils.lerp(armRef.current.rotation.x, targetArmRotation.x, 0.1);
        armRef.current.rotation.z = THREE.MathUtils.lerp(armRef.current.rotation.z, targetArmRotation.z, 0.1);

        // Body subtile breathing
        groupRef.current.position.y = Math.sin(time) * 0.1;
    });

    return (
        <group ref={groupRef}>
            {/* Body */}
            <mesh position={[0, -0.5, 0]}>
                <capsuleGeometry args={[0.5, 1, 4, 16]} />
                <meshStandardMaterial color="#a855f7" roughness={0.3} metalness={0.8} />
            </mesh>

            {/* Head */}
            <mesh ref={headRef} position={[0, 1.2, 0]}>
                <sphereGeometry args={[0.45, 32, 32]} />
                <meshStandardMaterial color="#fae8ff" />

                {/* Eyes Group */}
                <group ref={eyesRef} position={[0, 0, 0.35]}>
                    <mesh position={[-0.15, 0.05, 0]}>
                        <sphereGeometry args={[0.06, 16, 16]} />
                        <meshStandardMaterial color="#0f172a" />
                    </mesh>
                    <mesh position={[0.15, 0.05, 0]}>
                        <sphereGeometry args={[0.06, 16, 16]} />
                        <meshStandardMaterial color="#0f172a" />
                    </mesh>
                </group>

                {/* Smile */}
                <mesh position={[0, -0.1, 0.4]} rotation={[Math.PI / 2, 0, 0]}>
                    <torusGeometry args={[0.1, 0.02, 16, 32, Math.PI]} />
                    <meshStandardMaterial color="#ec4899" />
                </mesh>
            </mesh>

            {/* Right Arm (Pointing) */}
            <group position={[0.6, 0, 0]}>
                <mesh ref={armRef}>
                    <cylinderGeometry args={[0.08, 0.08, 0.8, 16]} />
                    <meshStandardMaterial color="#ec4899" />
                    <mesh position={[0, 0.45, 0]}>
                        <sphereGeometry args={[0.12, 16, 16]} />
                        <meshStandardMaterial color="#fae8ff" />
                    </mesh>
                </mesh>
            </group>

            {/* Left Arm */}
            <mesh position={[-0.6, -0.2, 0]} rotation={[0, 0, 0.2]}>
                <cylinderGeometry args={[0.08, 0.08, 0.8, 16]} />
                <meshStandardMaterial color="#ec4899" />
                <mesh position={[0, -0.4, 0]}>
                    <sphereGeometry args={[0.12, 16, 16]} />
                    <meshStandardMaterial color="#fae8ff" />
                </mesh>
            </mesh>

            <ContactShadows opacity={0.4} scale={10} blur={2} far={4.5} />
        </group>
    );
};

const InteractiveAvatar = () => {
    return (
        <div className="w-full h-[400px] cursor-none">
            <Canvas shadows>
                <PerspectiveCamera makeDefault position={[0, 0.5, 5]} fov={35} />
                <ambientLight intensity={0.5} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
                <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ec4899" />
                <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                    <AvatarModel />
                </Float>
                <Environment preset="city" />
            </Canvas>
        </div>
    );
};

export default InteractiveAvatar;
