'use client';

import { app, firestore } from '@/lib/firebase';
import { getAuth, onAuthStateChanged, User } from 'firebase/auth';
import { doc, DocumentData, getDoc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Home() {
	const auth = getAuth(app);
	const [user, setUser] = useState<DocumentData | undefined>();
	const router = useRouter();

	useEffect(() => {
		const unsubscribe = auth.onAuthStateChanged(async (user) => {
			if (user) {
				const userRef = doc(firestore, 'users', user.uid);
				const userSnap = await getDoc(userRef);
				const userData = userSnap.data();
				setUser(userData);
			} else {
				setUser(undefined);
				router.push('/login');
			}
		});

		return () => unsubscribe();
	}, [auth, router]);

	return (
		<div>
			<button className="btn btn-primary">Button</button>
		</div>
	);
}
