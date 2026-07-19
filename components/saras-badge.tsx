"use client"

import { useState, useRef } from "react"

export function SarasBadge() {
  const [isDragging, setIsDragging] = useState(false)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const dragInfo = useRef({ startX: 0, startY: 0, initialX: 0, initialY: 0 })

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true)
    // Record where the user first clicked/touched
    dragInfo.current = {
      startX: e.clientX,
      startY: e.clientY,
      initialX: position.x,
      initialY: position.y
    }
    // Captures the pointer so dragging works even if the mouse moves outside the element quickly
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return
    
    // Calculate the distance moved from the starting point
    const dx = e.clientX - dragInfo.current.startX
    const dy = e.clientY - dragInfo.current.startY
    
    setPosition({
      x: dragInfo.current.initialX + dx,
      y: dragInfo.current.initialY + dy
    })
  }

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(false)
    e.currentTarget.releasePointerCapture(e.pointerId)
  }

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{
        transform: `translate(${position.x}px, ${position.y}px)`,
        touchAction: "none" // Prevents the screen from scrolling while dragging on mobile
      }}
      className={`fixed bottom-6 left-6 z-[9999] flex items-center gap-2 rounded-full border border-primary/20 bg-background/90 px-4 py-2 text-xs shadow-lg backdrop-blur-md select-none transition-shadow ${
        isDragging ? "cursor-grabbing shadow-2xl opacity-95" : "cursor-grab hover:shadow-xl opacity-90"
      }`}
    >
      <span className="opacity-70">Made by</span>
      <span className="font-bold tracking-wide text-primary">Saras Studios</span>
    </div>
  )
}