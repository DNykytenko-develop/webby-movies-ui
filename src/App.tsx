import Footer from './components/Footer'
import Header from './components/Header'
import Movies from './components/Movies'
import UserAuth from './components/UserAuth'
import { useAppSelector } from './store/hooks.ts'

function App() {
	const { isAuthenticated } = useAppSelector((state) => state.auth);

	return (
		<div className='min-h-screen flex flex-col'>
			<Header />
			<main className='container mx-auto py-8 flex-1'>
				{!isAuthenticated ? (
					<UserAuth />
				) : (
					<Movies />
				)}
			</main>
			<Footer />
		</div>
	);
}

export default App;
