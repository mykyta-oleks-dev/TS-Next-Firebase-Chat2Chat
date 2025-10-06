'use client';

import Chatroom from '@/components/Chatroom';
import Users from '@/components/Menu';
import { auth, firestore } from '@/lib/firebase';
import { ChatroomDataExt, UserData, UserDataExt } from '@/lib/types';
import { doc, getDoc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Home() {
	const [user, setUser] = useState<UserDataExt | undefined>();
	const [activeChatroom, setActiveChatroom] = useState<
		ChatroomDataExt | undefined
	>();
	const router = useRouter();

	useEffect(() => {
		const unsubscribe = auth.onAuthStateChanged(async (user) => {
			if (user) {
				const userRef = doc(firestore, 'users', user.uid);
				const userSnap = await getDoc(userRef);
				const userId = userSnap.id;
				const userData = userSnap.data() as UserData;
				setUser({
					id: userId,
					...userData,
				});
			} else {
				setUser(undefined);
				router.push('/login');
			}
		});

		return () => unsubscribe();
	}, [router]);

	if (!user) return <div>Loading...</div>;

	return (
		<div className="flex h-full">
			<div className="flex-shrink-0 h-full">
				<Users
					currentUser={user}
					onChatroomClick={(chatroom: ChatroomDataExt) =>
						setActiveChatroom(chatroom)
					}
					activeChatroom={activeChatroom}
				/>
			</div>
			<div className="flex-grow h-full">
				<Chatroom currentUser={user} chatroom={activeChatroom} />
			</div>
		</div>
	);
}
