import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'

import {
  RouterProvider,
} from "react-router-dom";
import router from './routes/Routes.jsx';
import AuthProvider from './providers/AuthProvider.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
     <AuthProvider>
     <RouterProvider
       router={router}
       fallbackElement={<span className="loading loading-md loading-spinner text-info block mx-auto mt-20"></span>}
     />
     </AuthProvider>
  </React.StrictMode>,
)
