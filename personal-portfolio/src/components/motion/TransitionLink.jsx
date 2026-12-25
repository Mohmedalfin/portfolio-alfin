import { Link } from 'react-router';
import { useMotion } from '../../hooks/useMotion.js';

/** A real link that plays the page transition. Modified and non-primary clicks behave normally. */
export default function TransitionLink({ as: Component = Link, to, onClick, ...props }) {
  const { transitionTo } = useMotion();

  const handleClick = (event) => {
    onClick?.(event);
    const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    const elsewhere = props.target && props.target !== '_self';
    if (event.defaultPrevented || event.button !== 0 || modified || elsewhere) return;
    event.preventDefault();
    transitionTo(to);
  };

  return <Component {...props} to={to} onClick={handleClick} />;
}
