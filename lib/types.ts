import { FieldValue } from 'firebase/firestore';

export interface UserData {
	avatarUrl: string;
	email: string;
	name: string;
}

export interface UserDataExt extends UserData {
	id: string;
}

export interface MessageData {
	sender: UserData;
	content: string;
	time: string;
}

export interface MessageDataExt extends MessageData {
	id: string;
}

export interface ChatroomData {
	users: UserDataExt['id'][];
	usersData: { [key: UserDataExt['id']]: UserDataExt };
	timestamp: FieldValue;
	lastMessage?: MessageData;
}

export interface ChatroomDataExt extends ChatroomData {
	id: string;
}
