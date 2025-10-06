import { FaPaperclip, FaPaperPlane } from 'react-icons/fa';

const Input = () => {
	return (
		<div className="flex items-center p-4 border-t border-gray-200">
			<FaPaperclip className="text-gray-400 cursor-pointer" />
			<input
				type="text"
				className="flex-1 border-none p-2 outline-none"
			/>
			<FaPaperPlane className="text-gray-400 cursor-pointer" />
		</div>
	);
};

export default Input;
