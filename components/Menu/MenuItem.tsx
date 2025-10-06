import { MessageData, UserDataExt } from '@/lib/types';
import Image from 'next/image';

const UserCard = ({
	avatarUrl,
	name,
	latestMessage,
	type,
	active,
}: {
	avatarUrl: UserDataExt['avatarUrl'];
	name: UserDataExt['name'];
	latestMessage?: MessageData;
	type: 'user' | 'chat';
	active?: boolean;
}) => {
	const isUser = type === 'user';

	const time =
		latestMessage?.time
			? typeof latestMessage.time === 'string'
				? latestMessage.time
				: latestMessage.time.toDate().toISOString()
			: undefined;

	return (
		<div
			className={`flex items-center w-full p-4 border-b relative hover:cursor-pointer ${
				active ? 'bg-gray-200' : ''
			}`}
		>
			<div className="flex-shrink-0 mr-4 relative">
				<div className="w-12 h-12 rounded-full overflow-hidden">
					<Image
						src={avatarUrl}
						className="object-cover"
						alt={`User's ${name} generated avatar`}
						width={48}
						height={48}
						unoptimized
					/>
				</div>
			</div>
			<div className="flex-1">
				<div className="flex items-center justify-between">
					<h2 className="text-lg font-semibold">{name}</h2>
					{!isUser && time && (
						<span className="text-xs text-gray-500">{time}</span>
					)}
				</div>
				{!isUser && latestMessage && (
					<p className="text-sm text-gray-500 truncate text-left">
						{latestMessage.text}
					</p>
				)}
			</div>
		</div>
	);
};

export default UserCard;
