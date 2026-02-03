"use client";

import * as React from "react";
import { LogOut, UserCircle2 } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@shadcn/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@shadcn/ui/dropdown";
import { useApp } from "@/contexts/AppContext";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "@/modules/shadcn/ui/button";

export function ProfileMenu() {
	const [isDropdownOpen, setIsDropdownOpen] = React.useState(false);
	const { user, isLoading } = useApp();
	const router = useRouter();

	console.log(user);

	if (isLoading) {
		return (
			<div className='animate-pulse'>
				<div className='h-10 w-10 rounded-full bg-gray-200'></div>
			</div>
		);
	}

	if (!user) {
		return (
			<div
				className='relative flex size-10 shrink-0 overflow-hidden rounded-full ring-1
          ring-slate-300'
			>
				<UserCircle2 size={24} />
			</div>
		);
	}

	if (user)
		return (
			<DropdownMenu open={isDropdownOpen} onOpenChange={setIsDropdownOpen}>
				<DropdownMenuTrigger asChild className='cursor-pointer'>
					<div className='relative'>
						<Avatar>
							<AvatarImage asChild src={user.picture}>
								<Image src={user.picture} alt='test' width={50} height={50} />
							</AvatarImage>
							<AvatarFallback>
								<UserCircle2 size={24} />
							</AvatarFallback>
						</Avatar>
					</div>
				</DropdownMenuTrigger>
				<DropdownMenuContent
					className='flex w-[16rem] flex-col px-5 py-5'
					side='bottom'
					align='end'
				>
					<div className='mb-3 flex flex-row justify-start gap-x-3'>
						<Avatar>
							<AvatarImage asChild src={user.picture}>
								<Image src={user.picture} alt='test' width={50} height={50} />
							</AvatarImage>
							<AvatarFallback>
								<UserCircle2 size={24} />
							</AvatarFallback>
						</Avatar>
						<div className='flex flex-col justify-center'>
							{user && (
								<h1 className='max-w-40 truncate font-semibold'>{`${user.name}`}</h1>
							)}
							<p className='text-muted-foreground max-w-40 truncate text-sm'>
								{user?.email}
							</p>
						</div>
					</div>

					<Button
						variant={"outline"}
						className='w-full cursor-pointer hover:bg-destructive hover:text-white'
						onClick={() => router.push("/logout")}
					>
						<LogOut size={16} />
						Logout
					</Button>
				</DropdownMenuContent>
			</DropdownMenu>
		);
}
