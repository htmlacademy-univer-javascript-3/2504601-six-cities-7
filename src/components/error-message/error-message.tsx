import type {JSX} from 'react';

type ErrorMessageProps = {
  message: string;
};

function ErrorMessage({message}: ErrorMessageProps): JSX.Element {
  return <p role="alert" style={{color: '#d93025', textAlign: 'center', margin: '16px 0'}}>{message}</p>;
}

export default ErrorMessage;
