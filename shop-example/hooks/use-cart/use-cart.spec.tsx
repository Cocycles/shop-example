import { renderHook, act } from '@testing-library/react';
import { useCart } from './use-cart.js';

it('adds items and totals them', () => {
  const { result } = renderHook(() => useCart());
  act(() => result.current.add({ id: 'mug', name: 'Coffee mug', cents: 1200 }));
  act(() => result.current.add({ id: 'mug', name: 'Coffee mug', cents: 1200 }));
  act(() => result.current.add({ id: 'tee', name: 'T-shirt', cents: 1499 }));
  expect(result.current.count).toBe(3);
  expect(result.current.totalCents).toBe(3899);
});

it('removes items', () => {
  const { result } = renderHook(() => useCart());
  act(() => result.current.add({ id: 'mug', name: 'Coffee mug', cents: 1200 }));
  act(() => result.current.remove('mug'));
  expect(result.current.count).toBe(0);
});

it('clears the cart', () => {
  const { result } = renderHook(() => useCart());
  act(() => result.current.add({ id: 'mug', name: 'Coffee mug', cents: 1200 }));
  act(() => result.current.clear());
  expect(result.current.count).toBe(0);
});

it('counts a re-added item twice', () => {
  const { result } = renderHook(() => useCart());
  act(() => result.current.add({ id: 'cap', name: 'Cap', cents: 900 }));
  act(() => result.current.add({ id: 'cap', name: 'Cap', cents: 900 }));
  expect(result.current.items[0].quantity).toBe(2);
});

it('has() finds an added item', () => {
  const { result } = renderHook(() => useCart());
  act(() => result.current.add({ id: 'tee', name: 'T-shirt', cents: 1499 }));
  expect(result.current.has('tee')).toBe(true);
});
