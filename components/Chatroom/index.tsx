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
	onSnapshot,
	orderBy,
	query,
	serverTimestamp,
	Timestamp,
	updateDoc,
	where,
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
	const [isLoading, setIsLoading] = useState(false);

	useEffect(() => {
		if (!chatroom) return;

		setIsLoading(true);

		const unsubscribe = onSnapshot(
			query(
				collection(firestore, 'messages'),
				where('chatroomId', '==', chatroom.id),
				orderBy('time', 'asc')
			),
			(snapshot) => {
				const messagesData = snapshot.docs.map((doc) => ({
					id: doc.id,
					...(doc.data() as MessageData),
				}));

				setMessages(messagesData);
				setIsLoading(false);
			}
		);

		return () => unsubscribe();
	}, [currentUser, chatroom]);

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

	console.log(messages);

	return (
		<div className="flex flex-col h-full">
			<div className="flex-1 overflow-y-auto p-10">
				{isLoading && <p>Loading messages...</p>}
				{!isLoading &&
					messages.map((m) => (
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
