import { renderToString } from 'react-dom/server';
import { Raiz } from './Raiz';

export const render = () => renderToString(<Raiz />);
