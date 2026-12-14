import { Link } from 'react-router-dom';

/** Router link for internal pages, plain anchor for everything else. */
export default function SmartLink({ href, children, ...props }) {
  if (href.startsWith('/')) {
    return <Link to={href} {...props}>{children}</Link>;
  }
  return <a href={href} {...props}>{children}</a>;
}
