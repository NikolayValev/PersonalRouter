/** A list with square markers. Native markers, so they also print. */
export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="flex list-[square] flex-col gap-2 pl-5 leading-relaxed">
      {items.map((item) => (
        <li key={item} className="text-pretty pl-1">
          {item}
        </li>
      ))}
    </ul>
  )
}
