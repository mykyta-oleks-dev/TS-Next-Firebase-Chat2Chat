'use client';

import { ChatroomData, UserData, UserDataExt } from '@/lib/types';
import UserCard from './UserCard';
import { useState, useEffect } from 'react';
import { auth, firestore } from '@/lib/firebase';
import {
	collection,
	onSnapshot,
	query,
	addDoc,
	serverTimestamp,
	where,
	getDocs,
} from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

const tabs = ['users', 'chatrooms'] as const;

type Tab = (typeof tabs)[number];

const Users = ({ currentUser }: { currentUser: UserDataExt }) => {
	const [activeTab, setActiveTab] = useState<Tab>('users');
	const [loadingUsers, setLoadingUsers] = useState(false);

	const [users, setUsers] = useState<UserDataExt[]>([]);
	const [chatrooms, setChatrooms] = useState([]);

	const router = useRouter();

	useEffect(() => {
		setLoadingUsers(true);
		const taskQuery = query(collection(firestore, 'users'));

		const unsubscribe = onSnapshot(taskQuery, (querySnapshot) => {
			const users = querySnapshot.docs.map((doc) => ({
				id: doc.id,
				...(doc.data() as UserData),
			}));

			setUsers(users);
			setLoadingUsers(false);
		});

		return () => unsubscribe();
	}, []);

	console.log(users);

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
		console.log(user);

		const existingChatroom = query(
			collection(firestore, 'chatrooms'),
			where('users', '==', [user.id, currentUser.id])
		);

		try {
			const existingChatroomSnapshot = await getDocs(existingChatroom);

			if (existingChatroomSnapshot.docs.length > 0) {
				toast.error(
					'A chat with this user exists, check the chatrooms tab'
				);
				return;
			}

			const usersData = {
				[currentUser.id]: currentUser,
				[user.id]: user,
			};

			const chatroomData: ChatroomData = {
				users: [currentUser.id, user.id],
				usersData,
				timestamp: serverTimestamp(),
				lastMessage: null,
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

				{isUsers && loadingUsers && <p>Loading users</p>}
				{isUsers &&
					!loadingUsers &&
					users.map((u) => {
						if (u.id === currentUser.id) return null;
						return (
							<UserCard
								user={u}
								key={u.id}
								latestMessage={{
									message: 'Hey, how are you?',
									time: '2h ago',
								}}
								type="user"
								onClick={handleCreateChat}
							/>
						);
					})}
			</div>
		</div>
	);
};

export default Users;
