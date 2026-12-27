// Plays only this part of the YouTube video and remembers the second you stopped at.
import { useEffect, useRef } from 'react'
import { setPos, setDone } from './store'

let ytReady
function loadYT() {
  ytReady ??= new Promise((resolve) => {
    if (window.YT?.Player) return resolve(window.YT)
    window.onYouTubeIframeAPIReady = () => resolve(window.YT)
    const s = document.createElement('script')
    s.src = 'https://www.youtube.com/iframe_api'
    document.head.append(s)
  })
  return ytReady
}

export default function Player({ videoId, part, startAt, seek }) {
  const box = useRef(null)
  const player = useRef(null)

  useEffect(() => {
    let dead = false, timer
    const el = document.createElement('div') // YouTube replaces this node, so React never owns it
    box.current.append(el)
    loadYT().then((YT) => {
      if (dead) return
      player.current = new YT.Player(el, {
        host: 'https://www.youtube-nocookie.com',
        videoId,
        width: '100%', height: '100%',
        playerVars: { start: startAt, end: part.end, rel: 0, playsinline: 1 },
        events: {
          onStateChange: (e) => {
            if (e.data === YT.PlayerState.ENDED) { setPos(part.id, part.start); setDone(part.id, true) }
          },
        },
      })
      timer = setInterval(() => {
        const t = player.current?.getCurrentTime?.()
        if (t > part.start && t < part.end) setPos(part.id, Math.floor(t))
      }, 5000)
    })
    return () => {
      dead = true
      clearInterval(timer)
      player.current?.destroy?.()
      player.current = null
      box.current?.replaceChildren()
    }
  }, [videoId, part.id]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (seek && player.current?.seekTo) {
      player.current.seekTo(seek.t, true)
      player.current.playVideo()
    }
  }, [seek])

  return <div className="video" ref={box} />
}
