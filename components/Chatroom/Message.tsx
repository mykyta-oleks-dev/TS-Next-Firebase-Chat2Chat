import { MessageData, UserData } from '@/lib/types';

const Message = ({
	user,
	message,
}: {
	user: UserData;
	message: MessageData;
}) => {
	const isFromMe = message.sender.email === user.email;

	return (
		<div
			className={`flex mb-4 ${
				isFromMe ? 'justify-end' : 'justify-start'
			}`}
		>
			<div
				className={`w-10 h-10 ${
					isFromMe ? 'mx-2' : 'mr-2'
				} rounded-full overflow-hidden`}
			>
				<img
					src={message.sender.avatarUrl}
					alt={message.sender.name}
					className="w-full h-full object-cover"
				/>
			</div>
			<div
				className={`text-white p-2 rounded-md ${
					isFromMe
						? 'bg-blue-500 self-end'
						: 'bg-[#19d39e] self-start'
				}`}
			>
				<p>{message.content}</p>
				<div className='text-xs text-gray-300'>{message.time}</div>
			</div>
		</div>
	);
};

export default Message;
