import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import { Container } from '@/components/ui/Container';

export default function Login() {
  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-grow flex items-center justify-center py-24 bg-gray-50">
        <Container className="max-w-md w-full">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h1 className="text-2xl font-bold text-[#11141D] mb-6 text-center">Log in to your account</h1>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="email">Email</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent" 
                  placeholder="name@company.com" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="password">Password</label>
                <input 
                  type="password" 
                  id="password" 
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent" 
                  placeholder="••••••••" 
                />
              </div>
              <div className="flex items-center justify-between mt-2">
                <div className="flex items-center">
                  <input id="remember" type="checkbox" className="h-4 w-4 text-blue-600 border-gray-300 rounded" />
                  <label htmlFor="remember" className="ml-2 block text-sm text-gray-700">Remember me</label>
                </div>
                <a href="#" className="text-sm font-medium text-blue-600 hover:text-blue-500">Forgot password?</a>
              </div>
              <button 
                type="submit" 
                className="w-full bg-[#11141D] text-white py-2 px-4 rounded-lg hover:bg-gray-800 transition-colors mt-4"
              >
                Sign in
              </button>
            </form>
            <p className="mt-6 text-center text-sm text-gray-600">
              Don&apos;t have an account? <a href="#" className="font-medium text-blue-600 hover:text-blue-500">Sign up</a>
            </p>
          </div>
        </Container>
      </div>
      <Footer />
    </main>
  );
}
