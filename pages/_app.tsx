
import type { AppProps } from 'next/app';
import { ToastContainer } from 'react-toastify';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-datepicker/dist/react-datepicker.css';
import 'react-toastify/dist/ReactToastify.css';
import 'slate-simple-editor/dist/index.css';
import '@/styles/main.scss';

const App = ({Component, pageProps}: AppProps) => (
  <>
    <Component {...pageProps} />
    <ToastContainer />
  </>
);

export default App;
