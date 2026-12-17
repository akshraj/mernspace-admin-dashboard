import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import LoginPage from './login';

describe('Login page', () => {
  const queryClient = new QueryClient();
  it('should render with required fields', () => {
    render(
      <QueryClientProvider client={queryClient}>
        <LoginPage />
      </QueryClientProvider>,
    );
    // getBy -> throws error if not found
    // findBy -> async
    // queryBy -> null
    expect(screen.getByText('Sign in')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Username')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Password')).toBeInTheDocument();
    expect(
      screen.getByRole('button', {
        name: 'Log in',
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('checkbox', {
        name: 'Remember me',
      }),
    ).toBeInTheDocument();
    expect(screen.getByText('Forgot password')).toBeInTheDocument();
  });
});
