import {describe, expect, it} from 'vitest';
import {BRUSSELS, PARIS} from '../../mocks/cities.ts';
import {appProcess, changeCity} from './app-process.ts';

describe('Reducer: appProcess', () => {
  it('should return initial state with unknown action and undefined state', () => {
    expect(appProcess.reducer(undefined, {type: ''})).toEqual({city: PARIS});
  });

  it('should return default state with unknown action', () => {
    expect(appProcess.reducer({city: BRUSSELS}, {type: ''})).toEqual({city: BRUSSELS});
  });

  it('should change city with "changeCity" action', () => {
    expect(appProcess.reducer({city: PARIS}, changeCity(BRUSSELS))).toEqual({city: BRUSSELS});
  });
});
