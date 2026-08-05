import { renderHook, waitFor } from '@testing-library/react';
import useFetch from './useFetch';

describe('useFetch', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should show loading state initially', () => {
    global.fetch = jest.fn(() => new Promise(() => {})) as jest.Mock;

    const { result } = renderHook(() => useFetch('http://localhost:3001/tickets'));
    
    expect(result.current.loading).toBe(true);
    expect(result.current.data).toBe(null);
    expect(result.current.error).toBe(null);
  });

  it('should fetch data successfully', async () => {
    const mockData = [
      { 
        ticketId: 'TCK-1', 
        title: 'Test',
        description: 'Test description',
        priority: 'High',
        status: 'Open',
        assignedTo: 'Test User'
      }
    ];
    
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve(mockData),
      } as Response)
    ) as jest.Mock;

    const { result } = renderHook(() => useFetch('http://localhost:3001/tickets'));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.data).toEqual(mockData);
    expect(result.current.error).toBe(null);
  });

  it('should handle fetch errors', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: false,
        status: 404,
      } as Response)
    ) as jest.Mock;

    const { result } = renderHook(() => useFetch('http://localhost:3001/tickets'));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error).toBeTruthy();
    expect(result.current.data).toBe(null);
  });

  it('should handle network errors', async () => {
    global.fetch = jest.fn(() =>
      Promise.reject(new Error('Network error'))
    ) as jest.Mock;

    const { result } = renderHook(() => useFetch('http://localhost:3001/tickets'));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error).toBe('Network error');
    expect(result.current.data).toBe(null);
  });
});
