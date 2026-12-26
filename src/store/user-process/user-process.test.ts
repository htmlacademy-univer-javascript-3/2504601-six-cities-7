import {describe, expect, it} from 'vitest';
import {AuthorizationStatus} from '../../const';
import {makeFakeUser} from '../../test-utils/mocks';
import {checkAuth, login, logout} from '../api-actions.ts';
import {userProcess} from './user-process';

describe('Reducer: userProcess', () => {
  const emptyState = {authorizationStatus: AuthorizationStatus.Unknown, user: null};
  const user = makeFakeUser();

  it('should return initial state with unknown action and undefined state', () => {
    expect(userProcess.reducer(undefined, {type: ''})).toEqual(emptyState);
  });

  it('should set "Auth" and save user on "checkAuth.fulfilled"', () => {
    const result = userProcess.reducer(emptyState, checkAuth.fulfilled(user, '', undefined));

    expect(result).toEqual({authorizationStatus: AuthorizationStatus.Auth, user});
  });

  it('should set "NoAuth" on "checkAuth.rejected"', () => {
    const result = userProcess.reducer(emptyState, checkAuth.rejected(null, '', undefined));

    expect(result).toEqual({authorizationStatus: AuthorizationStatus.NoAuth, user: null});
  });

  it('should set "Auth" and save user on "login.fulfilled"', () => {
    const result = userProcess.reducer(
      {authorizationStatus: AuthorizationStatus.NoAuth, user: null},
      login.fulfilled(user, '', {email: user.email, password: '123'})
    );

    expect(result).toEqual({authorizationStatus: AuthorizationStatus.Auth, user});
  });

  it('should set "NoAuth" and drop user on "logout.fulfilled"', () => {
    const result = userProcess.reducer(
      {authorizationStatus: AuthorizationStatus.Auth, user},
      logout.fulfilled(undefined, '', undefined)
    );

    expect(result).toEqual({authorizationStatus: AuthorizationStatus.NoAuth, user: null});
  });
});
