'use client';

import { UserData } from '@/lib/types';
import UserCard from './UserCard';
import { useState } from 'react';

const tabs = ['users', 'chatrooms'] as const;

type Tab = (typeof tabs)[number];

const Users = ({ user }: { user: UserData }) => {
	const [activeTab, setActiveTab] = useState<Tab>('users');

	const handleTabChange = (tab: Tab) => () => setActiveTab(tab);

	return (
		<div className="shadow-lg h-screen overflow-auto mt-4 mb-20">
			<div className="flex justify-between p-4">
				{tabs.map((tab) => (
					<button
						key={tab}
						type="button"
						className={`btn btn-outline capitalize ${
							activeTab === tab ? 'btn-primary' : ''
						}`}
						onClick={handleTabChange(tab)}
					>
						{tab}
					</button>
				))}
			</div>
			<div>
				<h1 className="px-4 capitalize text-base font-semibold">
					{activeTab}
				</h1>
				<UserCard
					user={{
						avatarUrl: 'http://avataaars.io',
						name: 'test name',
						email: 'test@mail.com',
					}}
					latestMessage={{
						message: 'Hey, how are you?',
						time: '2h ago',
					}}
					type={activeTab === 'users' ? 'user' : 'chat'}
				/>
			</div>
		</div>
	);
};

export default Users;
