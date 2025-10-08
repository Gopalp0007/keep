import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white border-t mt-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 text-center text-sm text-slate-500">
        Built with React • Keeper App • {new Date().getFullYear()}
      </div>
    </footer>
  );
};

export default Footer;
