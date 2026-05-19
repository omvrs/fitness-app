import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { App } from './App.jsx';
import { AuthProvider } from './store/AuthContext.jsx';
import { ThemeProvider } from './store/ThemeContext.jsx';

describe('App', () => {
  it('renders the public home page', () => {
    render(
      <MemoryRouter>
        <ThemeProvider>
          <AuthProvider>
            <App />
          </AuthProvider>
        </ThemeProvider>
      </MemoryRouter>,
    );

    expect(screen.getAllByText(/Elite Fitness Hub/i).length).toBeGreaterThan(0);
  });
});
