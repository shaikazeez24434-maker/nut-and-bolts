const variants = {
  primary:
    'bg-fire text-ink hover:bg-white hover:shadow-[0_12px_40px_-10px_rgba(255,106,19,0.7)] focus-visible:outline-fire',
  outline:
    'border border-silver/35 text-white hover:border-fire hover:text-fire hover:bg-fire/5',
  ghost: 'text-silver hover:text-fire',
  whatsapp:
    'bg-[#25D366] text-ink hover:bg-white hover:shadow-[0_12px_40px_-10px_rgba(37,211,102,0.6)]',
};

/**
 * Shared button / link. Renders an <a> when given href, otherwise a <button>.
 */
export default function Button({
  variant = 'primary',
  href,
  type = 'button',
  className = '',
  icon: Icon,
  iconRight: IconRight,
  children,
  ...rest
}) {
  const base =
    'group inline-flex items-center justify-center gap-2 rounded-md px-6 py-3.5 font-display text-base font-bold tracking-wider uppercase transition-all duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60';
  const classes = `${base} ${variants[variant]} ${className}`;
  const content = (
    <>
      {Icon && <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />}
      <span>{children}</span>
      {IconRight && (
        <IconRight
          className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (href) {
    const isExternal = /^https?:/.test(href);
    return (
      <a
        href={href}
        className={classes}
        {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}
