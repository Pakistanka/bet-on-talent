import { ReactNode } from 'react';
import { styled } from '@linaria/react';
import { colors, spacing } from '../styles/theme';

interface LayoutProps {
  children: ReactNode;
}

const Container = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: ${colors.backgroundDark};
`;

const Content = styled.div`
  flex: 1;
  width: 100%;
`;

const Footer = styled.footer`
  padding: ${spacing.xl} ${spacing.lg};
  text-align: center;
  background-color: ${colors.surface};
  border-top: 1px solid ${colors.border};
  color: ${colors.textSecondary};
  font-size: 0.875rem;

  @media (max-width: 768px) {
    padding: ${spacing.lg} ${spacing.md};
  }
`;

export function Layout({ children }: LayoutProps) {
  return (
    <Container>
      <Content>{children}</Content>
      <Footer>
        <p>© {new Date().getFullYear()} Live Score. All rights reserved.</p>
      </Footer>
    </Container>
  );
}
