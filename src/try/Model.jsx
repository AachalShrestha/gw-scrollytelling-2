import { useRef, useEffect, useState } from "react"
import { useGLTF, useAnimations } from "@react-three/drei"
import * as THREE from "three"
import { useFrame } from "@react-three/fiber"
import gsap from "gsap"

export default function Model({
  model,
  scale = 0.2,
  position = [0, 0, 0],
  rotation,
  emissiveColor = "#39FF14",
  emissiveIntensity = 1,
  doubleSide = false,
  animated = false,
  reachedPlanet,
  distance,
}) {
 
  const group = useRef()
  const hasPlayedRef = useRef(false)
  const { scene, animations } = useGLTF(`/${model}.glb`)
  const { actions, names } = useAnimations(animations, group)
  const speedRef = useRef(0.2)
  const targetSpeed = useRef(0.2);

useEffect(() => {
  scene.traverse((obj) => {
    if (!obj.isMesh) return

    const mat = obj.material
    if (!mat) return

    mat.emissive?.set(emissiveColor)
    mat.emissiveIntensity = emissiveIntensity

    if (doubleSide) mat.side = THREE.DoubleSide
  })
  
}, [scene, emissiveColor, emissiveIntensity, doubleSide])

  //Rotate model 
  useFrame((_, delta) => {
    if (!group.current) return

    speedRef.current = THREE.MathUtils.lerp(
      speedRef.current,
      targetSpeed.current,
      1
    )

    group.current.rotation.y += delta * speedRef.current
  })

  // plau anim 
useEffect(() => {
  if (!names.length || !actions) return

  const action = actions[names[0]]
  if (!action) return

  const THRESHOLD = 2773319

  // 🔼 Crossing UP
  if (distance > THRESHOLD && !hasPlayedRef.current) {
    console.log("play anim")

    hasPlayedRef.current = true
    targetSpeed.current = 3

    action.reset()
    action.setLoop(THREE.LoopOnce, 1)
    action.clampWhenFinished = true
    action.play()
  }

  // 🔽 Crossing DOWN (optional)
  if (distance <= THRESHOLD && hasPlayedRef.current) {
    hasPlayedRef.current = false
    targetSpeed.current = 0.2

    action.stop() // or leave it clamped
  }
}, [distance, actions, names])


  return (
  <group ref={group}>
    <primitive
      object={scene}
      scale={scale}
      position={position}
      rotation={rotation}
    />

  </group>
)

}
