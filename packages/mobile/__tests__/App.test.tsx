/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import App from '../App';
import { useAuthStore } from '../src/store/authStore';

jest.mock('../src/store/authStore', () => ({
  useAuthStore: jest.fn(),
}));

const mockLoadToken = jest.fn().mockResolvedValue(undefined);

beforeEach(() => {
  jest.mocked(useAuthStore).mockImplementation((selector: any) =>
    selector({
      isAuthenticated: false,
      isLoading: false,
      loadToken: mockLoadToken,
    }),
  );
});

afterEach(() => {
  mockLoadToken.mockClear();
});

test('renders correctly', () => {
  ReactTestRenderer.act(() => {
    ReactTestRenderer.create(<App />);
  });
});
