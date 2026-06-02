interface Props {
  url: string
  title?: string
}

export default function YoutubeEmbed({ url, title = "Vidéo de l'hôtel" }: Props) {
  return (
    <div className="relative w-full rounded-xl overflow-hidden" style={{ paddingTop: '56.25%' }}>
      <iframe
        className="absolute inset-0 w-full h-full"
        src={url}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  )
}