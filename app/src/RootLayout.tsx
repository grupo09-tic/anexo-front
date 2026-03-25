import { Outlet } from 'react-router-dom';
import { PageLayout, Header, Content, Sidebar as UiSidebar, type NavItem } from '@front-end/ui';

const tenantNavItems: NavItem[] = [
  { href: '/', label: 'Home', icon: 'tenant', },
  { href: '/admin', label: 'Administração', icon: 'usuario', },
];

export default function RootLayout() {
  return (
    <PageLayout>
      <UiSidebar navItems={tenantNavItems} />
      <Content>
        <Header />
        <Outlet />
      </Content>
    </PageLayout>
  );
}