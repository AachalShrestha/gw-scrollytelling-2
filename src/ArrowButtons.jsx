import gsap from "gsap"
import "./Arrows.css"
import { forwardRef, useEffect, useRef, useState } from "react"

const NORMAL_SPEED = 0.2
const BOOSTED_SPEED = 0.7

const ArrowButtons = forwardRef(function ArrowButtons(
  { setSpeed },
  ref
) {
  const containerRef = useRef(null)

  const [isBoosting, setIsBoosting] = useState(false)
  const [activeKeys, setActiveKeys] = useState({
    Z: false,
    S: false,
  })

  /* -------------------------------
     VISUAL FEEDBACK (GSAP)
  -------------------------------- */
  useEffect(() => {
    gsap.to(".arrow-Z", {
      opacity: activeKeys.Z ? 1 : 0.3,
      duration: 0.15,
      ease: "power2.out",
    })

    gsap.to(".arrow-S", {
      opacity: activeKeys.S ? 1 : 0.3,
      duration: 0.15,
      ease: "power2.out",
    })
  }, [activeKeys])

  /* -------------------------------
     KEYBOARD HANDLING
  -------------------------------- */
  useEffect(() => {
    const onKeyDown = (e) => {
      const key = e.key.toLowerCase()

      if (e.code === "Space") {
        setSpeed(BOOSTED_SPEED)
        setIsBoosting(true)
      }

      if (key === "z") {
        setActiveKeys((k) => ({ ...k, Z: true }))
      }

      if (key === "s") {
        setActiveKeys((k) => ({ ...k, S: true }))
      }
    }

    const onKeyUp = (e) => {
      const key = e.key.toLowerCase()

      if (e.code === "Space") {
        setSpeed(NORMAL_SPEED)
        setIsBoosting(false)
      }

      if (key === "z") {
        setActiveKeys((k) => ({ ...k, Z: false }))
      }

      if (key === "s") {
        setActiveKeys((k) => ({ ...k, S: false }))
      }
    }

    window.addEventListener("keydown", onKeyDown)
    window.addEventListener("keyup", onKeyUp)

    return () => {
      window.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("keyup", onKeyUp)
    }
  }, [setSpeed])

  /* -------------------------------
     RENDER
  -------------------------------- */
  return (
    <div
      className="arrowButtons-container"
      ref={(node) => {
        containerRef.current = node
        if (typeof ref === "function") ref(node)
        else if (ref) ref.current = node
      }}
    >
      {/* UP */}
      <div className="arrow arrow-Z">Z</div>

      {/* LEFT / DOWN / RIGHT */}
      <div className="arrowButtons-bottomRow">
        <div className="arrow arrowInactive arrow-Q">Q</div>
        <div className="arrow arrow-S">S</div>
        <div className="arrow arrowInactive arrow-D">D</div>
      </div>

      {/* SPEED */}
      <div className="speed-button">
        <button
          className={isBoosting ? "pressed" : ""}
          onMouseDown={() => {
            setSpeed(BOOSTED_SPEED)
            setIsBoosting(true)
          }}
          onMouseUp={() => {
            setSpeed(NORMAL_SPEED)
            setIsBoosting(false)
          }}
          onMouseLeave={() => {
            setSpeed(NORMAL_SPEED)
            setIsBoosting(false)
          }}
        >
          SPEED UP
        </button>
      </div>
    </div>
  )
})

export default ArrowButtons
