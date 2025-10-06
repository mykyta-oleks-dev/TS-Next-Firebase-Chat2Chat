'use client';

import { FaPaperclip, FaPaperPlane } from 'react-icons/fa';
import {
	CldUploadButton,
	CloudinaryUploadWidgetResults,
} from 'next-cloudinary';
import { Dispatch, SetStateAction, useState } from 'react';
import EmojiPicker, { EmojiClickData } from 'emoji-picker-react';
import { FaFaceSmileBeam } from 'react-icons/fa6';

const Input = ({
	messageText,
	setMessageText,
	onSend,
	onUploadSuccess,
	imageUrl,
}: {
	messageText: string;
	setMessageText: Dispatch<SetStateAction<string>>;
	onSend: () => void;
	onUploadSuccess: (result: CloudinaryUploadWidgetResults) => void;
	imageUrl?: string;
}) => {
	const [showEmojiPicker, setShowEmojiPicker] = useState(false);

	const handleEmojiClick = (emojiData: EmojiClickData, _event: MouseEvent) => {
		setMessageText((prev) => prev + emojiData.emoji);
	};

	return (
		<div className="flex items-center gap-2 px-4 py-1 border-t border-gray-200 bg-gray-100">
			<CldUploadButton
				uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET}
				className="cursor-pointer rounded-full transition bg-white hover:bg-blue-200 p-2"
				onSuccess={onUploadSuccess}
				options={{
					cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
					folder: 'chat2chat',
					sources: ['local', 'url'],
					maxFiles: 1
				}}
			>
				<FaPaperclip
					className={
						imageUrl?.trim() ? 'text-blue-500' : 'text-gray-400'
					}
				/>
			</CldUploadButton>

			<button
				type="button"
				className="cursor-pointer rounded-full transition bg-white hover:bg-blue-200 p-2"
				onClick={() => setShowEmojiPicker((prev) => !prev)}
			>
				<FaFaceSmileBeam />
			</button>
			<EmojiPicker
				open={showEmojiPicker}
				onEmojiClick={handleEmojiClick}
			/>
			<textarea
				className="flex-1 border-none p-2 outline-none resize-none"
				onChange={(e) => setMessageText(e.target.value)}
				value={messageText}
				onKeyUp={(e) => {
					if (e.key === 'Enter' && e.ctrlKey) onSend();
				}}
			/>
			<button
				onClick={onSend}
				className="cursor-pointer rounded-full transition bg-white hover:bg-blue-200 p-2"
			>
				<FaPaperPlane className="text-gray-400" />
			</button>
		</div>
	);
};

export default Input;
