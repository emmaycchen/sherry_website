const stats = [
  { value: "250+", label: "Visitors" },
  { value: "100+", label: "Food Vendors" },
  { value: "50+", label: "Tours" },
];

export function TourStats() {
  return (
    <ul className="flex gap-2 font-bold sm:gap-3">
      {stats.map(({ value, label }) => (
        <li
          key={label}
          className="flex h-[66px] flex-col justify-center border-l-[3px] border-background/40 pl-1.5 whitespace-nowrap sm:h-[90px] sm:border-l-[5px] sm:pl-2"
        >
          <p className="text-2xl leading-[1.333] sm:text-[30px]">{value}</p>
          <p className="text-base leading-[1.333] sm:text-2xl sm:leading-[1.333]">
            {label}
          </p>
        </li>
      ))}
    </ul>
  );
}
