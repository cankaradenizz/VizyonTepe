interface Props { children: React.ReactNode }

export default function SectionLabel({ children }: Props) {
  return <p className="section-label">{children}</p>
}
