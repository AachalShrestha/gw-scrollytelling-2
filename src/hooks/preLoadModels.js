import { useGLTF } from '@react-three/drei'
export function preloadModels(data) {
  data.forEach(item => {
    useGLTF.preload(`/${item.fake_name}.glb`)
  })
}