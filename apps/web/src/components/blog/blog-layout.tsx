import type { ReactNode } from "react";

import { SiteFooter } from "@/components/home/site-footer";
import { SiteNav } from "@/components/home/site-nav";

interface BlogLayoutProps {
	children: ReactNode;
	skipLabel: string;
	skipTo: string;
}

export function BlogLayout({ children, skipLabel, skipTo }: BlogLayoutProps) {
	return (
		<div className="home-page selection:bg-primary selection:text-primary-foreground">
			<a className="home-skip" href={skipTo}>
				{skipLabel}
			</a>
			<SiteNav compactStart />
			{children}
			<SiteFooter />
		</div>
	);
}
