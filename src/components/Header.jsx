import React from 'react';

const Header = () => {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-500 rounded-full w-10 h-10 flex items-center justify-center text-white font-bold">K</div>
          <div>
            <h1 className="text-xl font-semibold text-slate-800">Keeper</h1>
            <p className="text-sm text-slate-500">Simple & modern note keeping</p>
          </div>
        </div>
        <nav className="hidden md:flex gap-4 items-center text-slate-600">
          <a className="hover:text-slate-900" href="#create">Create</a>
          <a className="hover:text-slate-900" href="#notes">Notes</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
