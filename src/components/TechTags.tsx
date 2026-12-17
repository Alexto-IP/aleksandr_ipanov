export default function TechTags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" role="list">
      {items.map((item) => <li className="tech-tag" key={item}>{item}</li>)}
    </ul>
  )
}
