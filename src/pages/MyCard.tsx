import * as React from "react";
import { Button } from "@fluentui/react-components";
import { useStyles, composeButtonClass } from "./MyCard.styles";

type Props = {
  title: string;
  subtitle?: string;
  onSave?: () => void;
  onCancel?: () => void;
  primaryVariant?: "primary" | "subtle";
};

export const MyCard: React.FC<Props> = ({title, subtitle, onSave, onCancel, primaryVariant = "primary"}) => {
  const styles = useStyles();
  const primaryBtnClass = composeButtonClass(styles, primaryVariant);

  return (
    <div className={styles.root}>
      <div>
        <div className={styles.title}>{title}</div>
        {subtitle && <div className={styles.subtitle}>{subtitle}</div>}
      </div>

      <div className={styles.actions}>
        <Button className={styles.ctaSubtle} onClick={onCancel}>Cancelar</Button>
        <Button className={primaryBtnClass} appearance="primary" onClick={onSave}>
          Guardar
        </Button>
      </div>

      {/* Ejemplo de badge decorativo */}
      <div className={styles.badge}>Borrador</div>
    </div>
  );
};
