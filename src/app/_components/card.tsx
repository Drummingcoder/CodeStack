"use client";
type CardItem = {
  key: string;
  tile: string;
  texted: string;
};
type LanguageInfo = {
  key: string;
  name: string;
  src: string;
  year: number;
  purpose: string;
  typing: "Static" | "Dynamic";
  useCases: string[];
  pros: string[];
  cons: string[];
  learnLinks: { label: string; url: string }[];
};

export default function Card(
  {title, src, objs}:
  {title: string, src: string, objs: CardItem[]}
) {
	return (
		<div className="w-full max-w-md mx-auto flex flex-col">
			<h3 className="text-[clamp(1rem,5vmin,5rem)] font-bold self-center">{title}</h3>
      <img
        src={src}
        alt=""
        aria-hidden="true"
        className="size-[clamp(2.5rem,8vmin,5rem)] rounded-md bg-white p-1 self-center mt-2"
      />
      {objs.map((item) => (
        <div key={item.key} className="flex flex-row items-start p-4">
          <span className="ml-4 font-bold text-[clamp(1rem,2vmin,5rem)] w-28 shrink-0">{item.tile}: </span> <span className="ml-4 flex-1 text-[clamp(1rem,2vmin,5rem)]">{item.texted}</span>
        </div>
      ))}
		</div>
	);
}
