import React from 'react';

const Footer = () => {
  return (
    <footer className="py-8 text-center border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
      <p className="text-sm text-neutral-400 dark:text-neutral-500">
        &copy; {new Date().getFullYear()} <span className="font-semibold text-neutral-600 dark:text-neutral-400">Harini Sri Raja</span> · Built with React &amp; Tailwind CSS
      </p>
    </footer>
  );
};

export default Footer;
