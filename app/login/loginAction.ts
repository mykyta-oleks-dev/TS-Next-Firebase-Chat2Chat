'use server';

import { signInWithEmailAndPassword } from 'firebase/auth';
import { Errors, FormState } from './types';
import { redirect } from 'next/navigation';
import { auth } from '@/lib/firebase';

export async function loginAction(_prev: FormState, fd: FormData) {
	const newErrors: Errors = {};

	const email =
		typeof fd.get('email') === 'string' ? (fd.get('email') as string) : '';
	const password =
		typeof fd.get('password') === 'string'
			? (fd.get('password') as string)
			: '';

	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

	if (!email.trim()) {
		newErrors.email = 'Email is required!';
	} else if (!emailRegex.test(email)) {
		newErrors.email = 'Email is invalid!';
	}

	if (password.length < 6) {
		newErrors.password = 'Password has to be at least 6 characters!';
	}

	const values = {
		email: email.trim(),
		password: password.trim(),
	};

	if (Object.values(newErrors).length > 0) {
		return {
			...values,
			errors: newErrors,
		};
	}

	const userCredentials = await signInWithEmailAndPassword(
		auth,
		email,
		password
	);
	const user = userCredentials.user;

	if (user) {
		redirect('/');
	}
	
	return {
		...values,
		errors: {}
	}
}
