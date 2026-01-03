import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import TodoItem from '../components/TodoItem';

describe('TodoItem', () => {
    const mockTodo = {
        id: 1,
        text: 'Test Todo',
        completed: false,
    };

    it('renders todo text', () => {
        render(<TodoItem todo={mockTodo} deleteTodo={() => { }} toggleComplete={() => { }} />);
        expect(screen.getByText('Test Todo')).toBeInTheDocument();
    });

    it('calls toggleComplete when text is clicked', () => {
        const toggleMock = vi.fn();
        render(<TodoItem todo={mockTodo} deleteTodo={() => { }} toggleComplete={toggleMock} />);

        fireEvent.click(screen.getByText('Test Todo'));
        expect(toggleMock).toHaveBeenCalledWith(1);
    });

    it('calls deleteTodo when delete button is clicked', () => {
        const deleteMock = vi.fn();
        render(<TodoItem todo={mockTodo} deleteTodo={deleteMock} toggleComplete={() => { }} />);

        fireEvent.click(screen.getByText('Delete'));
        expect(deleteMock).toHaveBeenCalledWith(1);
    });

    it('applies completed class when todo is completed', () => {
        const completedTodo = { ...mockTodo, completed: true };
        const { container } = render(
            <TodoItem todo={completedTodo} deleteTodo={() => { }} toggleComplete={() => { }} />
        );

        // Check if the container div has the 'completed' class
        expect(container.firstChild).toHaveClass('completed');
    });
});
