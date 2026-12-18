import { HistoryIcon, HouseIcon, MoonIcon, SettingsIcon, SunIcon } from "lucide-react";
import { NavLink } from "react-router";
import { useTheme } from "@/features/theme/useTheme";
import styles from "./styles.module.css";

const links = [
  { to: "/", label: "Ir para a Home", icon: HouseIcon },
  { to: "/history", label: "Ver histórico", icon: HistoryIcon },
  { to: "/settings", label: "Configurações", icon: SettingsIcon },
] as const;

export function Menu() {
  const { theme, toggle } = useTheme();
  const ThemeIcon = theme === "dark" ? SunIcon : MoonIcon;
  const themeLabel = theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro";

  return (
    <nav className={styles.menu} aria-label="Navegação principal">
      {links.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end
          className={({ isActive }) => (isActive ? `${styles.menuLink} ${styles.active}` : styles.menuLink)}
          aria-label={label}
          title={label}
        >
          <Icon aria-hidden />
        </NavLink>
      ))}

      <button type="button" className={styles.menuLink} onClick={toggle} aria-label={themeLabel} title={themeLabel}>
        <ThemeIcon aria-hidden />
      </button>
    </nav>
  );
}
