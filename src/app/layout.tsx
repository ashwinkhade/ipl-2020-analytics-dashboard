import type {Metadata} from 'next';import './globals.css';
export const metadata:Metadata={title:'IPL 2020 | Season Analytics',description:'An interactive, data driven IPL 2020 season analytics dashboard.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
