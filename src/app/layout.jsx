import '@/styles/globals.css';
import { Toaster } from 'react-hot-toast';

export const metadata = {
    title: 'Nexavvy NBP Dashboard',
    description: 'Partner dashboard for Nexavvy Business Partner Program',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                <Toaster
                    position="top-right"
                    toastOptions={{
                        duration: 4000,
                        style: {
                            background: '#1e2530',
                            color: '#fff',
                            border: '1px solid rgba(0, 188, 212, 0.2)',
                        },
                        success: {
                            iconTheme: {
                                primary: '#00BCD4',
                                secondary: '#fff',
                            },
                        },
                    }}
                />
                {children}
            </body>
        </html>
    );
}
