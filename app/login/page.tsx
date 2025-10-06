import { Metadata } from 'next';
import LoginForm from './LoginForm';

const LoginPage = () => <LoginForm />;

export const metadata: Metadata = {
	title: 'Chat2Chat - Log In page',
	description: `Log in your user account and get back to your buddies!`,
};

export default LoginPage;
