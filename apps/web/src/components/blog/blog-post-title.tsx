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
			: "max-w-[23ch] text-[clamp(2.35rem,1.65rem+2.35vw,3.9rem)]";

	return (
		<Heading
			className={`text-balance font-heading font-medium leading-[1.04] tracking-[-0.03em] ${size}`}
			id={id}
		>
			{title} <em>– {subtitle}</em>
		</Heading>
	);
}
