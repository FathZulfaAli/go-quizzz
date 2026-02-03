import { ProfileMenu } from "../profile-menu/profile-menu";

export default function Header() {
	return (
		<header className='flex items-center justify-between w-full px-4 py-2 bg-white shadow-sm'>
			<h1 className='text-2xl font-semibold'>Go Quizzz</h1>
			<ProfileMenu />
		</header>
	);
}
