import { useEffect, useRef, useState } from 'react'
import { CornersOut, Pause, Play, SpeakerHigh, SpeakerSlash } from '@phosphor-icons/react'
import { GlassButton } from '../components/liquid-glass/glass-button'
import { RangeSlider } from '../components/liquid-glass/controls/RangeSlider'
import type { Content } from '../content'
import { still } from './common'

const clock = (n: number) => `${Math.floor(n / 60)}:${String(Math.floor(n % 60)).padStart(2, '0')}`

export function Player({ s, light }: { s: Content; light: boolean }) {
  const box = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const stopped = useRef(false) // the visitor pressed pause: scrolling must not restart it
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)
  const [time, setTime] = useState(0)
  const [length, setLength] = useState(40)

  useEffect(() => {
    const v = video.current!
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) v.pause()
      else if (!stopped.current && !still()) v.play().catch(() => {})
    }, { threshold: 0.3 })
    io.observe(v)
    return () => io.disconnect()
  }, [])

  const toggle = () => {
    const v = video.current!
    stopped.current = !v.paused
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }
  const sound = () => { const v = video.current!; v.muted = !v.muted; setMuted(v.muted) }
  const full = () => {
    const v = video.current as HTMLVideoElement & { webkitEnterFullscreen?: () => void }
    if (box.current!.requestFullscreen) box.current!.requestFullscreen().catch(() => {})
    else v.webkitEnterFullscreen?.() // iPhone
  }

  return (
    <div className="player" ref={box} dir="ltr">
      <video ref={video} src="./media/film.mp4" poster="./media/poster.jpg" muted loop playsInline preload="none" onClick={toggle}
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)} onLoadedMetadata={(e) => setLength(e.currentTarget.duration)} />
      <div className="controls">
        <GlassButton size="sm" onClick={toggle} aria-label={playing ? s.pause : s.play}>{playing ? <Pause size={18} weight="fill" /> : <Play size={18} weight="fill" />}</GlassButton>
        <div className="seek">
          <RangeSlider label={s.seek} showValue={false} min={0} max={Math.round(length * 10)} value={Math.round(time * 10)} onChange={(v) => { video.current!.currentTime = v / 10; setTime(v / 10) }} color="#C8F400" theme={light ? 'light' : 'dark'} size="sm" />
        </div>
        <span className="time">{clock(time)} / {clock(length)}</span>
        <GlassButton size="sm" onClick={sound} aria-label={muted ? s.unmute : s.mute}>{muted ? <SpeakerSlash size={18} /> : <SpeakerHigh size={18} />}</GlassButton>
        <GlassButton size="sm" onClick={full} aria-label={s.full}><CornersOut size={18} /></GlassButton>
      </div>
    </div>
  )
}
