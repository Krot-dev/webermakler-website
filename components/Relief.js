import Link from 'next/link';
import { Children, cloneElement, isValidElement } from 'react';

const cx = (...c) => c.filter(Boolean).join(' ');
const isInternal = (href) => typeof href === 'string' && href.startsWith('/');

/**
 * <ReliefButton variant="blue|green|orange|purple" shape="a|b" size="sm|md|lg">
 * Mit `href` als Link (intern via next/link), sonst als <button>.
 */
export function ReliefButton({ variant = 'blue', shape = 'a', size = 'md', href, disabled = false, type = 'button', className, children, ...rest }) {
  const classes = cx('relief', 'relief-btn', `relief--${variant}`, `relief--${shape}`, `relief--${size}`, className);
  const face = <span className="relief__face">{children}</span>;

  if (href) {
    if (disabled) {
      return <a aria-disabled="true" className={classes} {...rest}>{face}</a>;
    }
    if (isInternal(href)) {
      return <Link href={href} className={classes} {...rest}>{face}</Link>;
    }
    return <a href={href} className={classes} {...rest}>{face}</a>;
  }
  return (
    <button type={type} disabled={disabled} className={classes} {...rest}>
      {face}
    </button>
  );
}

/**
 * <ReliefTile variant shape icon title href> Kurztext </ReliefTile>
 * Ohne Inhalt als reine Logo-Kachel verwendbar (z. B. Icon-Marke).
 */
export function ReliefTile({ variant = 'blue', shape = 'a', icon, title, href, muted = false, className, style, children, ...rest }) {
  const classes = cx('relief', 'relief-tile', `relief--${variant}`, `relief--${shape}`, muted && 'relief-mute', className);
  const face = (
    <span className="relief__face">
      {icon && <span className="relief-tile__icon" aria-hidden="true">{icon}</span>}
      {title && <span className="relief-tile__title">{title}</span>}
      {children && <span className="relief-tile__text">{children}</span>}
    </span>
  );
  if (href) {
    return isInternal(href)
      ? <Link href={href} className={classes} style={style} {...rest}>{face}</Link>
      : <a href={href} className={classes} style={style} {...rest}>{face}</a>;
  }
  return <div className={classes} style={{ cursor: 'default', ...style }} {...rest}>{face}</div>;
}

/** 2 × 2 wie im Logo: A · B / B · A – eine gesetzte `shape` hat Vorrang. */
const GRID_SHAPES = ['a', 'b', 'b', 'a'];

export function ReliefGrid({ className, children, ...rest }) {
  let i = 0;
  return (
    <div className={cx('relief-grid', className)} {...rest}>
      {Children.map(children, (child) => {
        if (!isValidElement(child)) return child;
        const shape = child.props.shape ?? GRID_SHAPES[i++ % 4];
        return cloneElement(child, { shape });
      })}
    </div>
  );
}

/** Kleine Logo-Marke für Unterseiten: nur die Bereichsfarbe ist aktiv. */
const ORDER = ['blue', 'green', 'orange', 'purple'];

export function ReliefMark({ active, className }) {
  return (
    <ReliefGrid className={cx('page-hero__mark', className)} aria-hidden="true">
      {ORDER.map((c) => <ReliefTile key={c} variant={c} muted={active !== c} />)}
    </ReliefGrid>
  );
}
