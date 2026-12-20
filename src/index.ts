// neutro-ui. Los estilos van aparte, en "neutro-ui/styles.css", y los íconos en "neutro-ui/icons".

// ── Base: una pieza cada uno ──
export { Accordion } from "./components/Accordion.js";
export type { AccordionProps } from "./components/Accordion.js";
export { Alert } from "./components/Alert.js";
export { Badge } from "./components/Badge.js";
export { Button, LinkButton } from "./components/Button.js";
export type { ButtonProps, LinkButtonProps } from "./components/Button.js";
export { Card, CardHeader } from "./components/Card.js";
export type { CardProps } from "./components/Card.js";
export { CodeBlock, Table } from "./components/data.js";
export { Dialog } from "./components/Dialog.js";
export type { DialogProps } from "./components/Dialog.js";
export { EmptyState, Loading } from "./components/feedback.js";
export { Checkbox, RadioGroup, Select, TextArea, TextField } from "./components/fields.js";
export type { CheckboxProps, RadioGroupProps, SelectProps, TextAreaProps, TextFieldProps } from "./components/fields.js";
export { Heading } from "./components/Heading.js";
export type { HeadingProps } from "./components/Heading.js";
export { Icon } from "./components/Icon.js";
export type { IconProps } from "./components/Icon.js";
export { Container, Grid, Stack } from "./components/layout.js";
export type { ContainerProps, GridProps, Space, StackProps } from "./components/layout.js";
export { Link } from "./components/Link.js";
export type { LinkProps } from "./components/Link.js";
export { applyScheme, currentScheme, SCHEME_KEY } from "./components/scheme.js";
export type { Scheme } from "./components/scheme.js";
export { SchemeToggle } from "./components/SchemeToggle.js";
export { Section } from "./components/Section.js";
export { SkipLink } from "./components/SkipLink.js";
export { TagList } from "./components/TagList.js";
export { Timeline, TimelineItem } from "./components/Timeline.js";
export type { HeadingLevel, Tone } from "./components/types.js";
export { VisuallyHidden } from "./components/VisuallyHidden.js";

// ── Compuestos: armados con piezas de la base ──
export { ConfirmDialog } from "./patterns/ConfirmDialog.js";
export type { ConfirmDialogProps } from "./patterns/ConfirmDialog.js";
export { CopyField } from "./patterns/CopyField.js";
export { Footer } from "./patterns/Footer.js";
export type { FooterProps } from "./patterns/Footer.js";
export { NavBar } from "./patterns/NavBar.js";
export type { NavBarProps, NavItem } from "./patterns/NavBar.js";
export { PageHeader } from "./patterns/PageHeader.js";
export { SidebarLayout } from "./patterns/SidebarLayout.js";
export { SideNav } from "./patterns/SideNav.js";
export type { SideNavProps } from "./patterns/SideNav.js";
export { ToggleGroup } from "./patterns/ToggleGroup.js";
export type { ToggleGroupProps } from "./patterns/ToggleGroup.js";
