"use client";
import { AppPreloader } from "@/components/misc/loader";
import { Button } from "@/modules/shadcn/ui/button";
import { useAuth0 } from "@auth0/auth0-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Index() {
	const { isAuthenticated, isLoading, error, loginWithRedirect } = useAuth0();
	const router = useRouter();

	useEffect(() => {
		if (isAuthenticated) {
			router.replace("/home");
		}
	}, [isAuthenticated, router]);

	if (error) {
		return <div>Oops... {error.message}</div>;
	}

	if (isLoading) {
		return <AppPreloader className='h-screen' />;
	}

	if (isAuthenticated) {
		return null;
	}

	return (
		<div
			className='animate-slide-up flex min-h-screen w-full flex-col items-center
        justify-center gap-10 lg:flex-row'
		>
			<Image src='/login.svg' alt='login' width={500} height={500} className=' rounded-lg' />
			<div className='max-w-[400px] flex-col items-center lg:items-start text-foreground'>
				<h1 className='mt-3 text-3xl font-semibold'>Welcome to Go Quizzz!</h1>
				<p className='mt-1 text-base opacity-70'>Log in to access Go Quizzz</p>
				<div className='mt-5'>
					<Button variant={"default"} onClick={() => loginWithRedirect()}>
						Login
					</Button>
				</div>
			</div>
		</div>
	);
}
