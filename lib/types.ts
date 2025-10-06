export interface UserData {
	avatarUrl: string;
	email: string;
	name: string;
}

export interface MessageData {
	id: number;
	sender: UserData;
	content: string;
	time: string;
}
