export const blogGutter =
	"pr-[max(var(--home-gutter),env(safe-area-inset-right))] pl-[max(var(--home-gutter),env(safe-area-inset-left))]";

// Shared prose role for the hero lead and post excerpts; secondary text on aubergine panels.
export const blogLead =
	"text-pretty text-[length:var(--hero-body)] leading-[1.7] tracking-[0.01em]";

export const blogMutedOnDark =
	"text-[color:color-mix(in_oklab,var(--background)_86%,var(--primary))]";

export const blogTextLink =
	"underline decoration-1 decoration-muted-foreground underline-offset-[0.24em] hover:text-foreground hover:decoration-current";

export const blogAnchorOffset =
	"scroll-mt-[calc(var(--home-nav-compact)+1.25rem)]";
