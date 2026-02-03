import { cn } from "@/modules/shadcn/lib/utils";

export function AppPreloader({ className }: { className?: string }) {
	return (
		<div className={cn("w-screen h-screen flex items-center justify-center", className)}>
			<section className={"loader-container"}>
				<div className='loader' />
				<div className='loader' />
				<div className='loader' />
				<div className='loader' />
				<div className='loader' />
			</section>
		</div>
	);
}
