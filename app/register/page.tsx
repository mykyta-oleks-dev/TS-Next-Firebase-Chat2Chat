'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AvatarGenerator } from 'random-avatar-generator';
import { FormEvent, useEffect, useReducer, useState } from 'react';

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

const RegisterPage = () => {
	const router = useRouter();

	const [inputs, setInputs] = useState<Inputs>({
		name: '',
		email: '',
		password: '',
		confirmPassword: '',
		avatarUrl: '',
	});
	const [errors, setErrors] = useState<Partial<Omit<Inputs, 'avatarUrl'>>>(
		{}
	);
	const [loading, switchLoading] = useReducer((s) => !s, false);

	const setField = (key: (typeof fields)[number], value: string) => {
		setInputs((prev) => ({
			...prev,
			[key]: value,
		}));
	};

	useEffect(() => {
		setField('avatarUrl', generator.generateRandomAvatar());
	}, []);

	const generateAvatar = () =>
		setField('avatarUrl', generator.generateRandomAvatar());

	const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		console.log(inputs);
		switchLoading();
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

				<div className="flex items-center space-y-2 justify-between border border-gray-200 p-2">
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
								Submitting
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
						Login
					</Link>
				</span>
			</form>
		</div>
	);
};

export default RegisterPage;
