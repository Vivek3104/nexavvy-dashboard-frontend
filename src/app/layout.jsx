import '@/styles/globals.css';

export const metadata = {
    title: 'Nexavvy NBP Dashboard',
    description: 'Partner dashboard for Nexavvy Business Partner Program',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>{children}</body>
        </html>
    );
}
