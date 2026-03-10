import { useEffect, useRef } from 'react'

export default function BackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    videoRef.current?.play().catch(() => {})
  }, [])

  return (
    <div className="fixed inset-0 z-0 overflow-hidden">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        className="hidden md:block absolute inset-0 h-full w-full scale-110 object-cover"
        style={{ filter: 'blur(8px) brightness(0.3) sepia(0.4)' }}
      >
        <source src="/video/battle-bg.mp4" type="video/mp4" />
      </video>

      <img
        src="/images/battle-bg.jpg"
        alt=""
        className="md:hidden absolute inset-0 h-full w-full scale-110 object-cover"
        style={{ filter: 'blur(8px) brightness(0.3) sepia(0.4)' }}
      />

      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(26,26,20,0.75) 0%, rgba(26,26,20,0.55) 50%, rgba(26,26,20,0.85) 100%)',
        }}
      />
    </div>
  )
}
