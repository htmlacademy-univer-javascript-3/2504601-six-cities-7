import {describe, expect, it} from 'vitest';
import {capitalize, pluralize} from './utils';

describe('Utils', () => {
  it('should capitalize word', () => {
    expect(capitalize('room')).toBe('Room');
  });

  it('should use plural form only for several items', () => {
    expect(pluralize(1, 'adult')).toBe('1 adult');
    expect(pluralize(3, 'adult')).toBe('3 adults');
  });
});
