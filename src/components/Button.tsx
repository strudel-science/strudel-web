import * as React from 'react';
import MuiButton, { ButtonProps as MuiButtonProps } from '@mui/material/Button';
import { Link as GatsbyRouterLink, GatsbyLinkProps } from 'gatsby';

interface GatsbyLinkWrapperProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
  activeClassName?: string;
  partiallyActive?: boolean;
}

const GatsbyLink = React.forwardRef<HTMLAnchorElement, GatsbyLinkWrapperProps>(
  function GatsbyLink(props, ref) {
    const { to, activeClassName, partiallyActive, ...other } = props;
    const internal = /^\/(?!\/)/.test(to);

    if (internal) {
      const file = /\.[0-9a-z]+$/i.test(to);
      if (file) {
        return <a href={to} ref={ref} {...other} />;
      }
      return (
        <GatsbyRouterLink
          to={to}
          activeClassName={activeClassName}
          partiallyActive={partiallyActive}
          innerRef={ref}
          {...(other as Omit<GatsbyLinkProps<Record<string, unknown>>, 'to' | 'ref'>)}
        />
      );
    }

    return <a href={to} ref={ref} {...other} />;
  }
);

export type ButtonProps = MuiButtonProps & {
  to?: string;
  target?: string;
  rel?: string;
  activeClassName?: string;
  partiallyActive?: boolean;
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(props, ref) {
    const { to, ...buttonProps } = props;
    if (to) {
      return (
        <MuiButton
          component={GatsbyLink}
          to={to}
          ref={ref as React.Ref<HTMLAnchorElement>}
          {...(buttonProps as MuiButtonProps)}
        />
      );
    }
    return <MuiButton ref={ref} {...buttonProps} />;
  }
);
