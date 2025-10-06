'use client';

import { auth } from '@/lib/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useState } from 'react';

const fields = [
	'email',
	'password',
] as const;

type Inputs = {
	[K in (typeof fields)[number]]: string;
};

type Errors = Partial<Inputs>;

const LoginForm = () => {
	const router = useRouter();

	const [inputs, setInputs] = useState<Inputs>({
		email: '',
		password: '',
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

		if (!inputs.email.trim()) {
			newErrors.email = 'Email is required!';
		} else if (!emailRegex.test(inputs.email)) {
			newErrors.email = 'Email is invalid!';
		}

		if (inputs.password.length < 6) {
			newErrors.password = 'Password has to be at least 6 characters!';
		}

		return newErrors;
	};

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

			const { email, password } = Object.entries(
				inputs
			).reduce(
				(prev, input) => ({
					...prev,
					[input[0]]: input[1].trim(),
				}),
				{} as Inputs
			);

			const userCredentials = await signInWithEmailAndPassword(
				auth,
				email,
				password
			);
			const user = userCredentials.user;

			if (user) router.push('/')
			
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
					Don&apos;t yet have an account?{' '}
					<Link
						href="/register"
						className="text-primary hover:text-secondary hover:underline transition"
					>
						Register
					</Link>
				</span>
			</form>
		</div>
	);
};

export default LoginForm;
