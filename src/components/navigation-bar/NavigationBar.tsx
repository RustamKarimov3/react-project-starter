import { ScrollLink } from "@/components/scroll-link/ScrollLink";

import css from "./styles.module.css";

export const NavigationBar: React.FC = () => (
  <div className={css.navigationBar}>
    <ScrollLink>Обо мне</ScrollLink>
    <ScrollLink>Инструменты</ScrollLink>
    <ScrollLink>Проекты</ScrollLink>
    <ScrollLink>Фотки</ScrollLink>
  </div>
);
