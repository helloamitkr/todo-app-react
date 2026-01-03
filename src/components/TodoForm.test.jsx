import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import TodoForm from '../components/TodoForm';

describe('TodoForm', () => {
    it('renders input and button', () => {
        render(<TodoForm addTodo={() => { }} />);
        expect(screen.getByPlaceholderText('Add a new task...')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /add/i })).toBeInTheDocument();
    });

    it('calls addTodo when form is submitted with text', () => {
        const addTodoMock = vi.fn();
        render(<TodoForm addTodo={addTodoMock} />);

        const input = screen.getByPlaceholderText('Add a new task...');
        const button = screen.getByRole('button', { name: /add/i });

        fireEvent.change(input, { target: { value: 'New Task' } });
        fireEvent.click(button);

        expect(addTodoMock).toHaveBeenCalledWith('New Task');
        expect(addTodoMock).toHaveBeenCalledTimes(1);
    });

    it('does not call addTodo when input is empty', () => {
        const addTodoMock = vi.fn();
        render(<TodoForm addTodo={addTodoMock} />);

        const button = screen.getByRole('button', { name: /add/i });
        fireEvent.click(button);

        expect(addTodoMock).not.toHaveBeenCalled();
    });

    it('clears input after submission', () => {
        const addTodoMock = vi.fn();
        render(<TodoForm addTodo={addTodoMock} />);

        const input = screen.getByPlaceholderText('Add a new task...');
        const button = screen.getByRole('button', { name: /add/i });

        fireEvent.change(input, { target: { value: 'Task to clear' } });
        fireEvent.click(button);

        expect(input.value).toBe('');
    });
});
