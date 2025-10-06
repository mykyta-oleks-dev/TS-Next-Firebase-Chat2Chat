'use client';

import Image from 'next/image';
import Link from 'next/link';
import { AvatarGenerator } from 'random-avatar-generator';
import { useActionState, useEffect, useState } from 'react';
import { registerAction } from './registerAction';

const generator = new AvatarGenerator();

const RegisterForm = () => {
	const [avatarUrl, setAvatarUrl] = useState('https://avataaars.io/');

	useEffect(() => {
		setAvatarUrl(generator.generateRandomAvatar());
	}, []);

	const generateAvatar = () => setAvatarUrl(generator.generateRandomAvatar());

	const [{ errors, ...inputs }, formAction, isLoading] = useActionState(
		registerAction,
		{
			name: '',
			email: '',
			password: '',
			confirmPassword: '',
			avatarUrl: 'https://avataaars.io/',
			errors: {},
		}
	);

	return (
		<div className="flex justify-center items-center h-screen p-10 m-2">
			<form
				className="space-y-4 w-full max-w-2xl shadow-lg p-10"
				// onSubmit={handleSubmit}
				action={formAction}
			>
				<h1 className="text-xl text-center font-semibold text-primary">
					Chat<span className="font-bold text-secondary">2</span>Chat
				</h1>

				<h2 className="text-lg text-center font-semibold">Register</h2>

				<div>
					<div className="flex items-center space-y-2 justify-between p-2">
						<Image
							src={avatarUrl}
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
						<input
							type="text"
							name="avatarUrl"
							hidden
							value={avatarUrl}
							readOnly
						/>
					</div>
					{errors.avatarUrl && (
						<span className="text-sm text-red-500">
							{errors.avatarUrl}
						</span>
					)}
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
						defaultValue={inputs.name}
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
						defaultValue={inputs.email}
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
						defaultValue={inputs.password}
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
						defaultValue={inputs.confirmPassword}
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
						{isLoading ? (
							<>
								Submitting{' '}
								<span className="loading loading-spinner loading-xs"></span>
							</>
						) : (
							'Register'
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

export async function generateMetadata() {
	return {
		title: 'Chat2Chat - Register page',
		description: `Create a new user account to chat with everybody!`,
	};
}

export default RegisterForm;
