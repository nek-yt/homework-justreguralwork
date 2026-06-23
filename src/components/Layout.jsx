import React from 'react';
import { Outlet } from 'react-router';
import Header from './Header';

const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="grow pt-20">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;