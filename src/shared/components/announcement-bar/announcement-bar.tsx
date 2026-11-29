import type { ReactNode } from "react";

type AnnouncementBarProps = {
	message?: ReactNode;
};

const inverseFocus =
	"focus-visible:outline-(length:--border-focus) focus-visible:outline-offset-2 focus-visible:outline-text-inverse";

export function AnnouncementBar({
	message = (
		<>
			Refer your Friends &amp; Family Earn up{" "}
			<span className="text-text-inverse-secondary">20%</span>
		</>
	),
}: AnnouncementBarProps) {
	return (
		<aside
			aria-label="Announcement"
			className="sticky top-0 z-50 flex w-full items-center justify-center overflow-hidden bg-surface-inverse pr-[var(--space-9)] pl-[var(--grid-margin-mobile)] text-text-inverse"
			style={{ height: "var(--announcement-bar-height)" }}
		>
			<p className="type-body-s min-w-0 truncate text-center text-text-inverse">{message}</p>
			<div className="absolute top-1/2 right-[var(--grid-margin-mobile)] flex -translate-y-1/2 items-center gap-[var(--space-1)]">
				<button
					type="button"
					aria-label="Announcement options"
					className={`inline-flex h-[var(--space-4)] w-[var(--grid-margin-mobile)] items-center justify-center gap-[var(--space-1)] ${inverseFocus}`}
				>
					<span aria-hidden="true" className="size-[var(--space-1)] rounded-full bg-line" />
					<span
						aria-hidden="true"
						className="size-[var(--space-1)] rounded-full bg-text-inverse-secondary/50"
					/>
					<span
						aria-hidden="true"
						className="size-[var(--space-1)] rounded-full bg-text-inverse-secondary/50"
					/>
				</button>
			</div>
		</aside>
	);
}
