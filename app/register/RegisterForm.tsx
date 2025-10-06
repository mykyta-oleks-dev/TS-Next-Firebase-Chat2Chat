'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AvatarGenerator } from 'random-avatar-generator';
import { FormEvent, useEffect, useState } from 'react';
import { auth, firestore } from '@/lib/firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

const generator = new AvatarGenerator();

const fields = [
	'name',
	'email',
	'password',
	'confirmPassword',
	'avatarUrl',
] as const;

type Inputs = {
	[K in (typeof fields)[number]]: string;
};

type Errors = Partial<Omit<Inputs, 'avatarUrl'>>;

const RegisterForm = () => {
	const router = useRouter();

	const [inputs, setInputs] = useState<Inputs>({
		name: '',
		email: '',
		password: '',
		confirmPassword: '',
		avatarUrl: 'https://avataaars.io/',
	});
	const [errors, setErrors] = useState<Errors>({});
	const [loading, setLoading] = useState(false);

	const setField = (key: keyof Inputs, value: string) => {
		setInputs((prev) => ({
			...prev,
			[key]: value,
		}));
	};

	const validateForm = () => {
		const newErrors: Errors = {};

		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

		if (!inputs.name.trim()) {
			newErrors.name = 'Name is required!';
		}

		if (!inputs.email.trim()) {
			newErrors.email = 'Email is required!';
		} else if (!emailRegex.test(inputs.email)) {
			newErrors.email = 'Email is invalid!';
		}

		if (inputs.password.length < 6) {
			newErrors.password = 'Password has to be at least 6 characters!';
		}

		if (inputs.password !== inputs.confirmPassword) {
			newErrors.confirmPassword = "Password confirmation doesn't match!";
		}

		return newErrors;
	};

	useEffect(() => {
		setField('avatarUrl', generator.generateRandomAvatar());
	}, []);

	const generateAvatar = () =>
		setField('avatarUrl', generator.generateRandomAvatar());

	const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		setErrors({});
		setLoading(true);

		const newErrors = validateForm();

		try {
			if (Object.values(newErrors).length > 0) {
				setErrors(newErrors);
				setLoading(false);
				return;
			}

			const { name, email, password, avatarUrl } = Object.entries(
				inputs
			).reduce(
				(prev, input) => ({
					...prev,
					[input[0]]: input[1].trim(),
				}),
				{} as Inputs
			);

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

			router.push('/')
			
			setLoading(false);
		} catch (e) {
			console.error(e);
			setLoading(false);
		}
	};

	return (
		<div className="flex justify-center items-center h-screen p-10 m-2">
			<form
				className="space-y-4 w-full max-w-2xl shadow-lg p-10"
				onSubmit={handleSubmit}
			>
				<h1 className="text-xl text-center font-semibold text-primary">
					Chat<span className="font-bold text-secondary">2</span>Chat
				</h1>

				<div className="flex items-center space-y-2 justify-between p-2">
					<Image
						src={inputs.avatarUrl}
						className="rounder-full"
						alt="User's generated avatar"
						width={80}
						height={80}
						unoptimized
					/>
					<button
						type="button"
						className="btn btn-outline"
						onClick={generateAvatar}
					>
						New Avatar
					</button>
				</div>

				<div>
					<label
						htmlFor="name"
						className="label text-base label-text"
					>
						Name
					</label>
					<input
						required
						type="text"
						name="name"
						id="name"
						className="w-full input input-bordered"
						value={inputs.name}
						onChange={(e) => setField('name', e.target.value)}
					/>
					{errors.name && (
						<span className="text-sm text-red-500">
							{errors.name}
						</span>
					)}
				</div>
				<div>
					<label
						htmlFor="email"
						className="label text-base label-text"
					>
						Email
					</label>
					<input
						required
						type="email"
						name="email"
						id="email"
						className="w-full input input-bordered"
						value={inputs.email}
						onChange={(e) => setField('email', e.target.value)}
					/>
					{errors.email && (
						<span className="text-sm text-red-500">
							{errors.email}
						</span>
					)}
				</div>
				<div>
					<label
						htmlFor="password"
						className="label text-base label-text"
					>
						Password
					</label>
					<input
						required
						type="password"
						name="password"
						id="password"
						className="w-full input input-bordered"
						value={inputs.password}
						onChange={(e) => setField('password', e.target.value)}
					/>
					{errors.password && (
						<span className="text-sm text-red-500">
							{errors.password}
						</span>
					)}
				</div>
				<div>
					<label
						htmlFor="confirmPassword"
						className="label text-base label-text"
					>
						Confirm Password
					</label>
					<input
						required
						type="password"
						name="confirmPassword"
						id="confirmPassword"
						className="w-full input input-bordered"
						value={inputs.confirmPassword}
						onChange={(e) =>
							setField('confirmPassword', e.target.value)
						}
					/>
					{errors.confirmPassword && (
						<span className="text-sm text-red-500">
							{errors.confirmPassword}
						</span>
					)}
				</div>

				<div>
					<button
						type="submit"
						className="btn btn-block bg-primary text-white"
					>
						{loading ? (
							<>
								Submitting{' '}
								<span className="loading loading-spinner loading-xs"></span>
							</>
						) : (
							'Submit'
						)}
					</button>
				</div>

				<span>
					Already have an account?{' '}
					<Link
						href="/login"
						className="text-primary hover:text-secondary hover:underline transition"
					>
						Log In
					</Link>
				</span>
			</form>
		</div>
	);
};

export default RegisterForm;
