import AdminFooterFeature from "@/components/footer/admin-footer.component";
import AdminHeaderNavigationFeature from "@/components/header/admin-header-navigation.component";
import { Inter } from "next/font/google";
import { Container, Header, Content, Footer, Sidebar } from 'rsuite';
import { AuthWrapper } from "./authWrapper";
import './style.scss'

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children, }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <AuthWrapper>
      <Container className='default-template-view'>
        <Header className="default-template-view-header">
          <AdminHeaderNavigationFeature />
        </Header>
        <Content className='default-template-view-content'>
          {children}
        </Content>
      </Container>
    </AuthWrapper>
  );
}
