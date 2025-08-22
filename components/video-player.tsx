"use client"

interface VideoPlayerProps {
  videoUrl: string
  title: string
}

export function VideoPlayer({ videoUrl, title }: VideoPlayerProps) {
  return (
    <div
      className="w-full rounded-lg overflow-hidden bg-muted shadow-lg"
      style={{ position: "relative", paddingBottom: "53.75%", height: 0 }}
    >
      <iframe
        src="https://www.loom.com/embed/d9d2b3af11d44a53bfada5cb6875a7d7?sid=cad6e4be-8eb7-47da-980d-8041d262bf43"
        title={title}
        frameBorder="0"
        allowFullScreen
        webkitAllowFullScreen
        mozAllowFullScreen
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
      />
    </div>
  )
}
