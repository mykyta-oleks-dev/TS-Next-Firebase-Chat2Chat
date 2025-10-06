import { Metadata } from 'next';
import RegisterForm from './RegisterForm';

const RegisterPage = () => <RegisterForm />;

export const metadata: Metadata = {
	title: 'Chat2Chat - Register page',
	description: `Create a new user account to chat with everybody!`,
};

export default RegisterPage;
