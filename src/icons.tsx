// Íconos de neutro-ui: "neutro-ui/icons". Uno por export, así cada web carga solo los que usa.
// Trazos de Lucide (licencia ISC) y logo de WhatsApp de Simple Icons (CC0): ver THIRD_PARTY_NOTICES.md.
import type { ReactNode } from "react";
import { Icon } from "./components/Icon.js";
import type { IconProps } from "./components/Icon.js";

type Props = Omit<IconProps, "children">;
const make = (paths: ReactNode) => (props: Props) => <Icon {...props}>{paths}</Icon>;

/** Volver. */
export const ArrowLeftIcon = /* @__PURE__ */ make(<path d="M19 12H5M11 6l-6 6 6 6" />);
/** Avanzar o ir a otra parte del sitio. */
export const ArrowRightIcon = /* @__PURE__ */ make(<path d="M5 12h14M13 6l6 6-6 6" />);
/** Sale del sitio o abre otra pestaña. */
export const ArrowUpRightIcon = /* @__PURE__ */ make(<path d="M7 7h10v10M7 17 17 7" />);
/** Aprendizaje o lectura. */
export const BookIcon = /* @__PURE__ */ make(<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20M8 7h8M8 11h6" />);
/** Fecha. */
export const CalendarIcon = /* @__PURE__ */ make(<><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>);
/** Listo o incluido. */
export const CheckIcon = /* @__PURE__ */ make(<path d="M20 6 9 17l-5-5" />);
/** Desplegar. */
export const ChevronDownIcon = /* @__PURE__ */ make(<path d="m6 9 6 6 6-6" />);
/** Anterior. */
export const ChevronLeftIcon = /* @__PURE__ */ make(<path d="m15 18-6-6 6-6" />);
/** Siguiente. */
export const ChevronRightIcon = /* @__PURE__ */ make(<path d="m9 18 6-6-6-6" />);
/** Cerrar. */
export const CloseIcon = /* @__PURE__ */ make(<path d="M18 6 6 18M6 6l12 12" />);
/** Descargar. */
export const DownloadIcon = /* @__PURE__ */ make(<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />);
/** Correo. */
export const MailIcon = /* @__PURE__ */ make(<><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></>);
/** Abrir el menú. */
export const MenuIcon = /* @__PURE__ */ make(<path d="M4 7h16M4 12h16M4 17h16" />);
/** Tema oscuro. */
export const MoonIcon = /* @__PURE__ */ make(<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />);
/** Más opciones. */
export const MoreIcon = /* @__PURE__ */ make(<path d="M5 12h.01M12 12h.01M19 12h.01" strokeWidth="3" />);
/** Agregar. */
export const PlusIcon = /* @__PURE__ */ make(<path d="M5 12h14M12 5v14" />);
/** Buscar. */
export const SearchIcon = /* @__PURE__ */ make(<><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></>);
/** Cuenta o persona. */
export const UserIcon = /* @__PURE__ */ make(<><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>);
/** Formación. */
export const SchoolIcon = /* @__PURE__ */ make(<path d="M22 10 12 5 2 10l10 5 10-5ZM6 12v5c3 2.5 9 2.5 12 0v-5M22 10v6" />);
/** Tema claro. */
export const SunIcon = /* @__PURE__ */ make(<><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" /></>);
/** Copiar. */
export const CopyIcon = /* @__PURE__ */ make(<><rect x="8" y="8" width="14" height="14" rx="2" /><path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2" /></>);
/** Editar. */
export const EditIcon = /* @__PURE__ */ make(<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5ZM15 5l4 4" />);
/** Sitio web o idioma. */
export const GlobeIcon = /* @__PURE__ */ make(<><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" /></>);
/** Inicio. */
export const HomeIcon = /* @__PURE__ */ make(<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8M3 10a2 2 0 0 1 .71-1.53l7-6a2 2 0 0 1 2.58 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />);
/** Cerrar la sesión. */
export const LogOutIcon = /* @__PURE__ */ make(<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9" />);
/** Plegar o desplegar el menú lateral. */
export const PanelLeftIcon = /* @__PURE__ */ make(<><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 3v18" /></>);
/** Ajustes. */
export const SettingsIcon = /* @__PURE__ */ make(<path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4" />);
/** Eliminar. */
export const TrashIcon = /* @__PURE__ */ make(<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M10 11v6M14 11v6" />);
/** Equipo o personas. */
export const UsersIcon = /* @__PURE__ */ make(<><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /><circle cx="9" cy="7" r="4" /></>);

// Logos de otras marcas: solo para enlazar a ese servicio.
export const GitHubIcon = /* @__PURE__ */ make(<><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></>);
export const InstagramIcon = /* @__PURE__ */ make(<><rect x="2" y="2" width="20" height="20" rx="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01" /></>);
export const LinkedInIcon = /* @__PURE__ */ make(<><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>);
export const WhatsAppIcon = /* @__PURE__ */ make(<path fill="currentColor" stroke="none" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />);
