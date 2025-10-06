import {
	ChatroomDataExt,
	MessageData,
	MessageDataExt,
	UserDataExt,
} from '@/lib/types';
import { useEffect, useState } from 'react';
import Input from './Input';
import Message from './Message';
import {
	addDoc,
	collection,
	doc,
	serverTimestamp,
	Timestamp,
	updateDoc,
} from 'firebase/firestore';
import { firestore } from '@/lib/firebase';
import toast from 'react-hot-toast';

const Chatroom = ({
	currentUser,
	chatroom,
}: {
	currentUser: UserDataExt;
	chatroom?: ChatroomDataExt;
}) => {
	const otherUser = chatroom
		? Object.values(chatroom?.usersData).filter(
				(u) => u.id !== currentUser.id
		  )[0]
		: undefined;

	const [messages, setMessages] = useState<MessageDataExt[]>([]);
	const [messageText, setMessageText] = useState('');

	useEffect(() => {}, [currentUser]);

	const handleSend = async () => {
		if (!messageText.trim() || !chatroom) return;

		const messageCollection = collection(firestore, 'messages');

		try {
			const messageData: MessageData = {
				chatroomId: chatroom.id,
				sender: currentUser,
				senderId: currentUser.id,
				text: messageText,
				time: serverTimestamp() as Timestamp,
				type: 'text',
			};

			const messageRef = await addDoc(messageCollection, messageData);

			const messageDataExt = {
				id: messageRef.id,
				...messageData,
			};

			const chatroomRef = doc(firestore, 'chatrooms', chatroom.id);
			await updateDoc(chatroomRef, {
				lastMessage: messageDataExt,
			});
		} catch (err) {
			toast.error(
				typeof err === 'object' &&
					err !== null &&
					'message' in err &&
					typeof err.message === 'string'
					? err.message
					: 'An unexpected error!'
			);
		}

		setMessageText('');
	};

	return (
		<div className="flex flex-col h-full">
			<div className="flex-1 overflow-y-auto p-10">
				{messages.map((m) => (
					<Message key={m.id} message={m} user={currentUser} />
				))}
			</div>
			<Input
				messageText={messageText}
				setMessageText={setMessageText}
				onSend={handleSend}
			/>
		</div>
	);
};

export default Chatroom;
