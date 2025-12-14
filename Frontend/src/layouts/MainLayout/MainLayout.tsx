import type { MainLayoutProps } from './MainLayout.types';
import './MainLayout.css';

export const MainLayout = ({ children, header, footer }: MainLayoutProps) => {
  return (
    <div className="main-layout">
      {header && <header className="main-layout-header">{header}</header>}
      <main className="main-layout-content">{children}</main>
      {footer && <footer className="main-layout-footer">{footer}</footer>}
    </div>
  );
};

