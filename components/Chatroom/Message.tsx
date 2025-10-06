import {
	MessageData,
	MessageDataExt,
	UserData,
	UserDataExt,
} from '@/lib/types';
import { Timestamp } from 'firebase/firestore';
import moment from 'moment';
import { CldImage } from 'next-cloudinary';

const Message = ({
	user,
	message,
}: {
	user: UserDataExt;
	message: MessageDataExt;
}) => {
	const isFromMe = message.sender.id === user.id;

	const getTimeAgo = (time: Timestamp) => {
		const date = time.toDate();
		const momentDate = moment(date);
		return momentDate.fromNow();
	};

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
				{['both', 'image'].includes(message.type) &&
					message.imageUrl?.trim() && (
						<CldImage
							width={400}
							height={400}
							src={message.imageUrl}
							alt={`Image from the message by ${
								message.sender.name
							}${
								message.time
									? ` at ${message.time
											.toDate()
											.toISOString()}`
									: ''
							}`}
							className="hover:cursor-pointer"
							onClick={() => {
								window.open(message.imageUrl, '_blank');
							}}
						/>
					)}
				{['both', 'text'].includes(message.type) && message.text && (
					<p>{message.text}</p>
				)}
				{message.time && (
					<div className="text-xs text-gray-300">
						{getTimeAgo(message.time)}
					</div>
				)}
			</div>
		</div>
	);
};

export default Message;
