interface Props {
  label: string
  titleLines: string[]
  bgImage: string
}

export default function PageHero({ label, titleLines, bgImage }: Props) {
  return (
    <section className="page-hero">
      <div className="page-hero-bg" style={{ backgroundImage: `url('${bgImage}')` }} />
      <div className="page-hero-content">
        <p className="page-hero-label">{label}</p>
        <h1 className="page-hero-title">
          {titleLines.map((line, i) => (
            <span key={i}>
              {i === 1 ? <em>{line}</em> : line}
              {i < titleLines.length - 1 && <br />}
            </span>
          ))}
        </h1>
      </div>
    </section>
  )
}
