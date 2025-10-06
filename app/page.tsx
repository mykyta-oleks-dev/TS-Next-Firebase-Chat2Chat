'use client';

import Chatroom from '@/components/Chatroom';
import Users from '@/components/Users';
import { auth, firestore } from '@/lib/firebase';
import { UserData } from '@/lib/types';
import { doc, getDoc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Home() {
	const [user, setUser] = useState<UserData | undefined>();
	const router = useRouter();

	useEffect(() => {
		const unsubscribe = auth.onAuthStateChanged(async (user) => {
			if (user) {
				const userRef = doc(firestore, 'users', user.uid);
				const userSnap = await getDoc(userRef);
				const userData = userSnap.data() as UserData;
				console.log(userData);
				setUser(userData);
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
			<div className="flex-shrink-0 w-3/12">
				<Users user={user} />
			</div>
			<div className="flex-grow w-9/12">
				<Chatroom user={user} />
			</div>
		</div>
	);
}
