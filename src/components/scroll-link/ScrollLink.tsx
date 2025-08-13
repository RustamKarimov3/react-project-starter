import css from "./scroll-link.module.css";

type ScrollLinkProps = {
  children: React.ReactNode;
};

export const ScrollLink: React.FC<ScrollLinkProps> = ({ children }) => (
  <button className={css.scrollLink}>{children}</button>
);
