import {describe, expect, it} from 'vitest';
import {act, renderHook} from '@testing-library/react';
import {configureStore} from '@reduxjs/toolkit';
import {Provider} from 'react-redux';
import type {ReactNode} from 'react';
import {COLOGNE} from '../mocks/cities';
import {changeCity} from '../store/app-process/app-process';
import {rootReducer} from '../store/root-reducer';
import {getCity} from '../store/selectors';
import {useAppDispatch, useAppSelector} from '.';

describe('Hooks: useAppDispatch, useAppSelector', () => {
  it('should dispatch action and read updated state', () => {
    const store = configureStore({reducer: rootReducer});
    const wrapper = ({children}: {children: ReactNode}) => <Provider store={store}>{children}</Provider>;
    const {result} = renderHook(
      () => ({dispatch: useAppDispatch(), city: useAppSelector(getCity)}),
      {wrapper}
    );

    act(() => {
      result.current.dispatch(changeCity(COLOGNE));
    });

    expect(result.current.city).toEqual(COLOGNE);
  });
});
