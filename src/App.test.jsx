import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, beforeEach } from 'vitest';
import App from './App';

describe('App Integration', () => {
    beforeEach(() => {
        localStorage.clear();
    });

    it('renders title and empty state initially', () => {
        render(<App />);
        expect(screen.getByText('My To-Do List')).toBeInTheDocument();
        expect(screen.getByText(/No tasks yet/i)).toBeInTheDocument();
    });

    it('adds a new todo', () => {
        render(<App />);

        const input = screen.getByPlaceholderText('Add a new task...');
        const addButton = screen.getByRole('button', { name: /add/i });

        fireEvent.change(input, { target: { value: 'New Integration Task' } });
        fireEvent.click(addButton);

        expect(screen.getByText('New Integration Task')).toBeInTheDocument();
        expect(screen.queryByText(/No tasks yet/i)).not.toBeInTheDocument();
    });

    it('deletes a todo', () => {
        render(<App />);

        // Add a todo first
        const input = screen.getByPlaceholderText('Add a new task...');
        const addButton = screen.getByRole('button', { name: /add/i });
        fireEvent.change(input, { target: { value: 'Task to Delete' } });
        fireEvent.click(addButton);

        // Verify it's there
        expect(screen.getByText('Task to Delete')).toBeInTheDocument();

        // Delete it
        const deleteButton = screen.getByText('Delete');
        fireEvent.click(deleteButton);

        // Verify it's gone
        expect(screen.queryByText('Task to Delete')).not.toBeInTheDocument();
    });

    it('persists todos in localStorage', () => {
        const { unmount } = render(<App />);

        // Add a todo
        const input = screen.getByPlaceholderText('Add a new task...');
        const addButton = screen.getByRole('button', { name: /add/i });
        fireEvent.change(input, { target: { value: 'Persisted Task' } });
        fireEvent.click(addButton);

        // Unmount (simulate refresh/close)
        unmount();

        // Render again
        render(<App />);
        expect(screen.getByText('Persisted Task')).toBeInTheDocument();
    });
});
