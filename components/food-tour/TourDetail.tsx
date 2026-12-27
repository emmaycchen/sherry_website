import Image from "next/image";

type TourDetailProps = {
  title: string;
  lines: string[];
};

export function TourDetail({ title, lines }: TourDetailProps) {
  return (
    <div className="relative pl-[34px]">
      <dt className="leading-6 font-semibold italic">
        <Image
          src="/icon/check-circle.svg"
          alt=""
          width={18.67}
          height={18.67}
          className="absolute top-[3px] left-0"
        />
        {title}
      </dt>
      {lines.map((line) => (
        <dd key={line} className="mt-1 max-w-[290px] text-base leading-[21px]">
          {line}
        </dd>
      ))}
    </div>
  );
}
