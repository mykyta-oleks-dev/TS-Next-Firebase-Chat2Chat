'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { loginAction } from './loginAction';

const LoginForm = () => {
	const [{ errors, ...inputs }, formAction, isLoading] = useActionState(
		loginAction,
		{
			email: '',
			password: '',
			errors: {},
		}
	);

	return (
		<div className="flex justify-center items-center h-screen p-10 m-2">
			<form
				className="space-y-4 w-full max-w-2xl shadow-lg p-10"
				action={formAction}
			>
				<h1 className="text-xl text-center font-semibold text-primary">
					Chat<span className="font-bold text-secondary">2</span>Chat
				</h1>
				<h2 className='text-lg text-center font-semibold'>Log In</h2>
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
							'Log In'
						)}
					</button>
				</div>

				<span>
					Don&apos;t have an account?{' '}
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
