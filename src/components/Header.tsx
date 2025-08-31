import React from 'react';
import { logout } from '../store/auth/index.ts';
import { useAppDispatch, useAppSelector } from '../store/hooks.ts';
import { Button } from './ui/button.tsx';

const Header: React.FC = () => {
	const dispatch = useAppDispatch()
	const { isAuthenticated, user } = useAppSelector(state => state.auth)

	const handleLogout = () => {
		dispatch(logout())
	}

	return (
		<header className='bg-gray-800 text-white p-4'>
			<div className='container mx-auto flex justify-between items-center'>
				<a href='/'>
					<h1 className='text-2xl font-bold'>WebbyLab Movies</h1>
				</a>
				{isAuthenticated && user && (
					<div className='flex items-center space-x-4'>
						<span className='text-white'>Hello, {user.name}</span>
						<Button 
							onClick={handleLogout}
							variant="destructive" 
							className='text-white border-white hover:bg-gray-700'
						>
							Logout
						</Button>
					</div>
				)}
			</div>
		</header>
	);
};

export default Header;