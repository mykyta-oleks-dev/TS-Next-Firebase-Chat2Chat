'use server';

import { auth, firestore } from '@/lib/firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { redirect } from 'next/navigation';
import { Errors, FormState } from './types';

export async function registerAction(_prev: FormState, fd: FormData) {
	const newErrors: Errors = {};

	const name =
		typeof fd.get('name') === 'string' ? (fd.get('name') as string) : '';
	const email =
		typeof fd.get('email') === 'string' ? (fd.get('email') as string) : '';
	const password =
		typeof fd.get('password') === 'string'
			? (fd.get('password') as string)
			: '';
	const confirmPassword =
		typeof fd.get('confirmPassword') === 'string'
			? (fd.get('confirmPassword') as string)
			: '';
	const avatarUrl =
		typeof fd.get('avatarUrl') === 'string'
			? (fd.get('avatarUrl') as string)
			: '';

	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

	if (!name.trim()) {
		newErrors.name = 'Name is required!';
	}

	if (!email.trim()) {
		newErrors.email = 'Email is required!';
	} else if (!emailRegex.test(email)) {
		newErrors.email = 'Email is invalid!';
	}

	if (password.length < 6) {
		newErrors.password = 'Password has to be at least 6 characters!';
	}

	if (password !== confirmPassword) {
		newErrors.confirmPassword = "Password confirmation doesn't match!";
	}

	if (!avatarUrl.trim()) {
		newErrors.avatarUrl = 'Avataaar URL has to be generated!'
	}

	const values = {
		name: name.trim(),
		email: email.trim(),
		password: password.trim(),
		confirmPassword: confirmPassword.trim(),
		avatarUrl: avatarUrl.trim(),
	};

	if (Object.values(newErrors).length > 0) {
		return {
			...values,
			errors: newErrors,
		};
	}

	const userCredentials = await createUserWithEmailAndPassword(
		auth,
		email,
		password
	);
	const user = userCredentials.user;

	const docRef = doc(firestore, 'users', user.uid);
	await setDoc(docRef, {
		name,
		email,
		avatarUrl,
	});

	redirect('/');
}
