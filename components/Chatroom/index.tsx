import { ChatroomDataExt, UserData } from '@/lib/types';
import Message from './Message';
import Input from './Input';

const Chatroom = ({ user, chatroom }: { user: UserData, chatroom?: ChatroomDataExt }) => {
	const messages = [
		{
			id: 1,
			sender: {
				name: 'Katy',
				email: 'katy@mail.com',
				avatarUrl: 'https://avataaars.io/',
			},
			content: 'Hey how are you',
			time: '2h ago',
		},
		{
			id: 2,
			sender: user,
			content: "I'm fine, wbu",
			time: '1h ago',
		},
	];

	return (
		<div className="flex flex-col h-full">
			<div className="flex-1 overflow-y-auto p-10">
				{messages.map((m) => (
					<Message key={m.id} message={m} user={user} />
				))}
			</div>
			<Input />
		</div>
	);
};

export default Chatroom;
