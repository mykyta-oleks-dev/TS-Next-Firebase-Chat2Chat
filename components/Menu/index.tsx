'use client';

import { auth, firestore } from '@/lib/firebase';
import {
	ChatroomData,
	ChatroomDataExt,
	UserData,
	UserDataExt,
} from '@/lib/types';
import { signOut } from 'firebase/auth';
import {
	addDoc,
	collection,
	getDocs,
	onSnapshot,
	query,
	serverTimestamp,
	Timestamp,
	where,
} from 'firebase/firestore';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import UserCard from './MenuItem';

const tabs = ['users', 'chatrooms'] as const;

type Tab = (typeof tabs)[number];

const Users = ({
	currentUser,
	onChatroomClick: handleChatroomClick,
	activeChatroom,
}: {
	currentUser: UserDataExt;
	onChatroomClick: (chatroom: ChatroomDataExt) => void;
	activeChatroom?: ChatroomDataExt;
}) => {
	const [activeTab, setActiveTab] = useState<Tab>('users');
	const [loading, setLoading] = useState(false);

	const [users, setUsers] = useState<UserDataExt[]>([]);
	const [chatrooms, setChatrooms] = useState<ChatroomDataExt[]>([]);

	const router = useRouter();

	useEffect(() => {
		setLoading(true);

		if (activeTab === 'users') {
			const taskQuery = query(collection(firestore, 'users'));

			const unsubscribeUsers = onSnapshot(taskQuery, (querySnapshot) => {
				const users = querySnapshot.docs.map((doc) => ({
					id: doc.id,
					...(doc.data() as UserData),
				}));

				setUsers(users);
				setLoading(false);
			});

			return () => unsubscribeUsers();
		} else {
			const chatroomsQuery = query(
				collection(firestore, 'chatrooms'),
				where('users', 'array-contains', currentUser.id)
			);

			const unsubscribeChatrooms = onSnapshot(
				chatroomsQuery,
				(querySnapshot) => {
					const chatrooms = querySnapshot.docs.map((doc) => ({
						id: doc.id,
						...(doc.data() as ChatroomData),
					}));

					setChatrooms(chatrooms);
					setLoading(false);
				}
			);

			return () => unsubscribeChatrooms();
		}
	}, [activeTab]);

	const handleTabChange = (tab: Tab) => () => setActiveTab(tab);

	const handleLogOut = () => {
		signOut(auth)
			.then(() => {
				router.push('/login');
				toast.success('Logout was successful!');
			})
			.catch((err) => {
				toast.error(err.message ?? 'An unexpected error!');
			});
	};

	const handleCreateChat = async (user: UserDataExt) => {
		const existingChatroom = query(
			collection(firestore, 'chatrooms'),
			where('users', 'array-contains', currentUser.id)
		);

		try {
			const existingChatroomSnapshot = await getDocs(existingChatroom);

			const foundDoc = existingChatroomSnapshot.docs.find((d) => {
				const data = d.data() as ChatroomData;
				return (
					Array.isArray(data.users) && data.users.includes(user.id)
				);
			});

			if (foundDoc) {
				const chatroomData = {
					id: foundDoc.id,
					...(foundDoc.data() as ChatroomData),
				};

				setActiveTab('chatrooms');
				handleChatroomClick(chatroomData);

				return;
			}

			const usersData = {
				[currentUser.id]: currentUser,
				[user.id]: user,
			};

			const chatroomData: ChatroomData = {
				users: [currentUser.id, user.id],
				usersData,
				timestamp: serverTimestamp() as Timestamp,
			};

			const chatroomRef = await addDoc(
				collection(firestore, 'chatrooms'),
				chatroomData
			);

			setActiveTab('chatrooms');
		} catch (err: unknown) {
			const message =
				typeof err === 'object' &&
				err !== null &&
				'message' in err &&
				typeof err.message === 'string'
					? err.message
					: 'An unexpected error!';
			toast.error(message);
		}
	};

	const isUsers = activeTab === 'users';

	return (
		<div className="shadow-lg h-full overflow-auto mt-4 mb-20">
			<div className="flex mx-2 gap-2 items-center">
				<div className="w-13 h-13 rounded-full overflow-hidden">
					<Image
						src={currentUser.avatarUrl}
						className="object-cover"
						alt={`User's ${currentUser.name} generated avatar`}
						width={52}
						height={52}
						unoptimized
					/>
				</div>

				<div>
					<h2 className="text-lg font-semibold">
						{currentUser.name}
					</h2>
					<p className="text-sm text-gray-500 truncate">
						{currentUser.email}
					</p>
				</div>
			</div>
			<div className="flex justify-between p-4 gap-2">
				{tabs.map((tab) => (
					<button
						key={tab}
						type="button"
						className={`btn btn-outline capitalize ${
							activeTab === tab ? 'btn-primary' : ''
						}`}
						onClick={handleTabChange(tab)}
					>
						{tab}
					</button>
				))}
				<button
					type="button"
					className="btn btn-outline btn-warning capitalize"
					onClick={handleLogOut}
				>
					Log Out
				</button>
			</div>
			<div>
				<h1 className="px-4 capitalize text-base font-semibold">
					{activeTab}
				</h1>

				{isUsers && loading && <p>Loading users</p>}
				{isUsers &&
					!loading &&
					users.map((u) => {
						if (u.id === currentUser.id) return null;
						return (
							<button
								className="w-full block"
								key={u.id}
								onClick={() => handleCreateChat(u)}
							>
								<UserCard
									avatarUrl={u.avatarUrl}
									name={u.name}
									type="user"
								/>
							</button>
						);
					})}

				{!isUsers && loading && <p>Loading chatrooms</p>}
				{!isUsers &&
					!loading &&
					chatrooms.map((cr) => {
						const otherUser = Object.values(cr.usersData).filter(
							({ id }) => id !== currentUser.id
						)[0];

						return (
							<button
								className="w-full block"
								key={cr.id}
								onClick={() => handleChatroomClick(cr)}
							>
								<UserCard
									name={otherUser.name}
									avatarUrl={otherUser.avatarUrl}
									key={cr.id}
									latestMessage={cr.lastMessage}
									type="chat"
									active={activeChatroom?.id === cr.id}
								/>
							</button>
						);
					})}
			</div>
		</div>
	);
};

export default Users;
