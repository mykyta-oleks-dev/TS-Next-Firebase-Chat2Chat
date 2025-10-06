import { FieldValue, Timestamp } from 'firebase/firestore';

export interface UserData {
	avatarUrl: string;
	email: string;
	name: string;
}

export interface UserDataExt extends UserData {
	id: string;
}

export interface MessageData {
	chatroomId: string;
	sender: UserDataExt;
	senderId: UserDataExt['id'];
	text: string;
	time: string | Timestamp;
	imageUrl?: string
	type: 'text' | 'image'
}

export interface MessageDataExt extends MessageData {
	id: string;
}

export interface ChatroomData {
	users: UserDataExt['id'][];
	usersData: { [key: UserDataExt['id']]: UserDataExt };
	timestamp: Timestamp;
	lastMessage?: MessageDataExt;
}

export interface ChatroomDataExt extends ChatroomData {
	id: string;
}
