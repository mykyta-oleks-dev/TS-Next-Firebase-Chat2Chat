import { UserData } from '@/lib/types';
import Image from 'next/image';

const UserCard = ({
	user,
	latestMessage: { message, time },
	type,
}: {
	user: UserData;
	latestMessage: { message: string; time: string };
	type: string;
}) => {
	console.log(type);
	const isUser = type === 'user';

	return (
		<div className="flex items-center p-4 border-b bg-gray-200 relative hover:cursor-pointer">
			<div className="flex-shrink-0 mr-4 relative">
				<div className="w-12 h-12 rounded-full overflow-hidden">
					<Image
						src={user.avatarUrl}
						className="object-cover"
						alt={`User's ${user.name} generated avatar`}
						width={48}
						height={48}
						unoptimized
					/>
				</div>
			</div>
			<div className="flex-1">
				<div className="flex items-center justify-between">
					<h2 className="text-lg font-semibold">{user.name}</h2>
					{!isUser && (
						<span className="text-xs text-gray-500">{time}</span>
					)}
				</div>
				{!isUser && (
					<p className="text-sm text-gray-500 truncate">{message}</p>
				)}
			</div>
		</div>
	);
};

export default UserCard;
