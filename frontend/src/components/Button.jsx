export function Button({ children, variant = 'primary', className = '', ...props }) {
  const styles = {
    primary: 'bg-primary text-white hover:bg-rose-700',
    secondary: 'bg-secondary text-white hover:bg-gray-950',
    ghost: 'bg-white/10 text-inherit hover:bg-white/20',
    outline: 'border border-gray-200 bg-white text-secondary hover:border-primary dark:border-white/10 dark:bg-white/5 dark:text-white',
  };

  return (
    <button
      className={`focus-ring inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold shadow-sm transition ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

