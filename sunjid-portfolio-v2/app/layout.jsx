import './globals.css';
import Navbar from '../components/Navbar';

export const metadata = {
  title: 'Sunjid Ahmed Siyem | Cyber Security Enthusiast',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white dark:bg-black text-gray-900 dark:text-gray-200">
        <Navbar />
        {children}
      </body>
    </html>
  );
}