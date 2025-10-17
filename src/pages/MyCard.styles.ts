import { makeStyles, shorthands, tokens, mergeClasses } from "@fluentui/react-components";

/**
 * Hook de estilos: devuelve un obj con nombres de clase
 * que aplican estilos basados en el tema actual de Fluent.
 */
export const useStyles = makeStyles({
  root: {
    display: "grid",
    gridTemplateColumns: "1fr auto",
    alignItems: "center",
    rowGap: "8px",
    columnGap: "12px",

    // Fondo que cambia con el tema (claro/oscuro/alto contraste)
    backgroundColor: tokens.colorNeutralBackground2,

    // shorthands = helpers para reglas repetitivas o largas
    ...shorthands.padding("16px"),
    ...shorthands.borderRadius(tokens.borderRadiusMedium),
    ...shorthands.border("1px", "solid", tokens.colorNeutralStroke1),

    // Sombra del tema (no hardcodear box-shadow)
    boxShadow: tokens.shadow4,

    // Respeta modo alto contraste automáticamente
  },

  title: {
    color: tokens.colorNeutralForeground1,
    fontWeight: 600,
    fontSize: "16px",
    lineHeight: "22px",
  },

  subtitle: {
    color: tokens.colorNeutralForeground2,
    fontSize: "12px",
    lineHeight: "16px",
  },

  // Botón “primario” usando colores de marca del tema
  ctaPrimary: {
    backgroundColor: tokens.colorBrandBackground,
    color: tokens.colorNeutralForegroundOnBrand,
    ":hover": { backgroundColor: tokens.colorBrandBackgroundHover },
    ":active": { backgroundColor: tokens.colorBrandBackgroundPressed },
    ":focus-visible": {
      // Anillo de foco accesible del tema
      ...shorthands.outline("2px", "solid", tokens.colorStrokeFocus2),
      outlineOffset: "2px",
    },
    ":disabled": {
      backgroundColor: tokens.colorNeutralBackgroundDisabled,
      color: tokens.colorNeutralForegroundDisabled,
    },
  },

  // Variante “sutil” (sin llenar)
  ctaSubtle: {
    backgroundColor: "transparent",
    color: tokens.colorBrandForeground1,
    ...shorthands.border("1px", "solid", tokens.colorBrandStroke1),
    ":hover": {
      backgroundColor: tokens.colorBrandBackground2,
    },
    ":active": {
      backgroundColor: tokens.colorBrandBackground2Hover,
    },
    ":focus-visible": {
      ...shorthands.outline("2px", "solid", tokens.colorStrokeFocus2),
      outlineOffset: "2px",
    },
    ":disabled": {
      color: tokens.colorNeutralForegroundDisabled,
      ...shorthands.border("1px", "solid", tokens.colorNeutralStrokeDisabled),
    },
  },

  // Ejemplo de “badge” con borde + radio + padding en una línea
  badge: {
    color: tokens.colorNeutralForeground3,
    backgroundColor: tokens.colorNeutralBackground3,
    ...shorthands.padding("2px", "6px"),
    ...shorthands.border("1px", "solid", tokens.colorNeutralStroke2),
    ...shorthands.borderRadius(tokens.borderRadiusSmall),
    fontSize: "11px",
    lineHeight: "14px",
  },

  // contenedor del grupo de botones
  actions: {
    display: "flex",
    gap: "8px",
    justifySelf: "end",
  },
});

/**
 * Helper para combinar clases según props
 */
export const composeButtonClass = (styles: ReturnType<typeof useStyles>, variant: "primary" | "subtle") =>
  mergeClasses(variant === "primary" ? styles.ctaPrimary : styles.ctaSubtle);
