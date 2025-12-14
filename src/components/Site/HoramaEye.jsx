import { useEffect, useRef, useState } from 'react'
import eyeBase from '../../assets/eye-base.png'


const HoramaEye = () => {
    const eyeRef = useRef(null)
    const [pupilPos, setPupilPos] = useState({ x: 0, y: 0 })

    useEffect(() => {
        const handleMouseMove = (e) => {
            const eye = eyeRef.current
            if (!eye) return

            const rect = eye.getBoundingClientRect()
            const eyeCenterX = rect.left + rect.width / 2
            const eyeCenterY = rect.top + rect.height / 2

            // Mouse position relative to eye center
            const deltaX = e.clientX - eyeCenterX
            const deltaY = e.clientY - eyeCenterY

            // Calculate angle
            const angle = Math.atan2(deltaY, deltaX)

            // Limit movement radius. 
            // The images are likely square or matched aspect ratio.
            // Let's assume a movement radius of ~8% of the container width
            const maxRadius = rect.width * 0.08

            const distance = Math.min(Math.sqrt(deltaX * deltaX + deltaY * deltaY), maxRadius)

            // Calculate pupil position
            const pupilX = Math.cos(angle) * distance
            const pupilY = Math.sin(angle) * distance

            setPupilPos({ x: pupilX, y: pupilY })
        }

        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [])

    return (
        <div className="horama-eye-container" ref={eyeRef} style={{
            width: '120px',
            height: '120px',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
        }}>
            {/* Base Eye Shape */}
            <img
                src={eyeBase}
                alt="Horama Eye Base"
                style={{
                    width: '100%',
                    height: 'auto',
                    position: 'relative',
                    zIndex: 1
                }}
            />

            {/* Pupil - Moves absolutely relative to center */}
            <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: `translate(calc(-50% + ${pupilPos.x}px), calc(-50% + ${pupilPos.y}px))`,
                width: '20%', // Adjust based on pupil image size relative to eye
                height: '20%',
                zIndex: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                pointerEvents: 'none'
            }}>
                <div style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    backgroundColor: 'var(--oxford-blue)',
                    boxShadow: '0 0 10px rgba(5, 34, 61, 0.5)'
                }} />
            </div>
        </div>
    )
}

export default HoramaEye
