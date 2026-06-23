import React from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router';
import Layout from './components/Layout';
import Main from './pages/Main/Main';
import About from './pages/About/About';
import Yagala from './pages/Yagala/Yagala';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Main />
      },
      {
        path: 'yagala',
        element: <Yagala />
      },
      {
        path: 'about',
        element: <About />
      }
    ]
  }
]);

export default function App() {
  return <RouterProvider router={router} />;
}