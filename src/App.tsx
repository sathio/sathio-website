import Hero from './components/sections/Hero';
import Navbar from './components/layout/Navbar';

function App() {
    return (
        <div className="min-h-screen bg-white">
            <main>
                <Navbar />
                <Hero />
                {/* Placeholder for future sections to allow scrolling */}
                <div className="h-screen w-full bg-offwhite flex items-center justify-center">
                    <p className="text-gray-400">Scene 2: The Noise (Coming Soon)</p>
                </div>
            </main>
        </div>
    )
}

export default App
