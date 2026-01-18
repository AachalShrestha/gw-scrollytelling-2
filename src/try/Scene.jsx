import { Canvas } from '@react-three/fiber'
import Model from './Model'
import { OrbitControls } from '@react-three/drei'

export default function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 5] }}>
      <OrbitControls />
      <ambientLight intensity={1} />
      <Model
                position={[0, 0, 0]}
                scale={1}
                model={"gw-holes2"}
                color={"0xfff2ff"}
                animated={true}
      
              
      />
    </Canvas>
  )
}
