import { render, screen, fireEvent } from '@testing-library/react';
import { FilterBar } from '@/components/FilterBar';
import { FilterCounts } from '@/lib/types';

const mockCounts: FilterCounts = {
  all: 100,
  result: 50,
  live: 25,
  upcoming: 25,
  ended: 50,
  cancelled: 10,
};

describe('FilterBar', () => {
  it('should render all filter buttons', () => {
    const mockOnFilterChange = jest.fn();
    render(
      <FilterBar
        activeFilter="all"
        counts={mockCounts}
        onFilterChange={mockOnFilterChange}
      />
    );

    expect(screen.getByText('All')).toBeInTheDocument();
    expect(screen.getByText('Result')).toBeInTheDocument();
    expect(screen.getByText('Live')).toBeInTheDocument();
    expect(screen.getByText('Upcoming')).toBeInTheDocument();
    expect(screen.getByText('Ended')).toBeInTheDocument();
    expect(screen.getByText('Cancelled')).toBeInTheDocument();
  });

  it('should display correct counts for each filter', () => {
    const mockOnFilterChange = jest.fn();
    render(
      <FilterBar
        activeFilter="all"
        counts={mockCounts}
        onFilterChange={mockOnFilterChange}
      />
    );

    expect(screen.getByText('100')).toBeInTheDocument();
    const count50 = screen.getAllByText('50');
    expect(count50.length).toBe(2); // Result and Ended
    const count25 = screen.getAllByText('25');
    expect(count25.length).toBe(2); // Live and Upcoming
    expect(screen.getByText('10')).toBeInTheDocument(); // Cancelled
  });

  it('should call onFilterChange when a filter button is clicked', () => {
    const mockOnFilterChange = jest.fn();
    render(
      <FilterBar
        activeFilter="all"
        counts={mockCounts}
        onFilterChange={mockOnFilterChange}
      />
    );

    fireEvent.click(screen.getByText('Live'));
    expect(mockOnFilterChange).toHaveBeenCalledWith('live');
  });

  it('should mark active filter button with aria-pressed', () => {
    const mockOnFilterChange = jest.fn();
    render(
      <FilterBar
        activeFilter="live"
        counts={mockCounts}
        onFilterChange={mockOnFilterChange}
      />
    );

    const liveButton = screen.getByText('Live').closest('button');
    expect(liveButton).toHaveAttribute('aria-pressed', 'true');
  });
});
