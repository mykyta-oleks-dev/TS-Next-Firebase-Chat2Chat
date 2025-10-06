import { FaPaperclip, FaPaperPlane } from 'react-icons/fa';

const Input = ({
	messageText,
	setMessageText,
	onSend,
}: {
	messageText: string;
	setMessageText: (text: string) => void;
	onSend: () => void;
}) => {
	return (
		<div className="flex items-center p-4 border-t border-gray-200">
			<button type="button" className="cursor-pointer">
				<FaPaperclip className="text-gray-400" />
			</button>
			<textarea
				className="flex-1 border-none p-2 outline-none resize-none"
				onChange={(e) => setMessageText(e.target.value)}
				value={messageText}
				onKeyUp={(e) => {
					if (e.key === 'Enter' && e.ctrlKey) onSend();
				}}
			/>
			<button onClick={onSend} className="cursor-pointer">
				<FaPaperPlane className="text-gray-400" />
			</button>
		</div>
	);
};

export default Input;
