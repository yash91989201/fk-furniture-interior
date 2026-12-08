interface BlogPostTitleProps {
	as: "h1" | "h2";
	id: string;
	subtitle: string;
	title: string;
}

export function BlogPostTitle({
	as: Heading,
	id,
	subtitle,
	title,
}: BlogPostTitleProps) {
	const size =
		Heading === "h1"
			? "mt-[clamp(0.75rem,2vw,1.75rem)] max-w-[27ch] text-[clamp(2.45rem,1.55rem+3.5vw,5.5rem)]"
			: "max-w-[23ch] text-[clamp(2rem,1.45rem+1.8vw,3.5rem)]";

	return (
		<Heading
			className={`text-balance font-heading font-medium leading-[1.04] tracking-[-0.03em] ${size}`}
			id={id}
		>
			{title}{" "}
			<em className="mt-[clamp(0.75rem,1.5vw,1.25rem)] block max-w-[34ch] text-pretty font-normal text-[clamp(1.25rem,1.1rem+0.5vw,1.625rem)] italic leading-[1.3] tracking-normal">
				{Heading === "h1" ? "– " : null}
				{subtitle}
			</em>
		</Heading>
	);
}
