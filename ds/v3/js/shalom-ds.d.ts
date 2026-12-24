/* Shalom DS 3 · tipos das funções que a página chama.
   No projeto TypeScript: /// <reference path="caminho/ds/v3/js/shalom-ds.d.ts" />
   ou o caminho em "include" do tsconfig. */

/** Elemento, ou seletor como '#janela'. */
type ShalomAlvo = string | Element | null;

interface Window {
  /** shalom-ds-surface.js: Janela, Folha e painel ancorado. */
  ShalomSurface?: {
    version: string;
    open(alvo: ShalomAlvo, gatilho?: Element | null): boolean;
    /** focus: para onde o foco vai quando o botão que abriu deixou de existir. */
    close(alvo: ShalomAlvo, opcoes?: { focus?: ShalomAlvo }): boolean;
    position(painel: ShalomAlvo): void;
    copy(bloco: Element): Promise<unknown>;
    refresh(raiz?: ParentNode): void;
    lockScroll(): void;
    unlockScroll(): void;
  };
  /** shalom-ds.js */
  ShalomDS?: { version: string; dismiss(el: Element): unknown; refresh(raiz?: ParentNode): void; transition: unknown };
  /** shalom-ds-form.js: Seleção, data e hora, busca, arquivo e quantidade. */
  ShalomDSForm?: {
    version: string;
    refresh(raiz?: ParentNode): void;
    select(el: Element): { open(): void; close(): void; readonly value: string; setValue(valor: string): void } | null;
    /** "05/03/1990" vira "1990-03-05". Data que não existe vira "". */
    date(texto: string): string;
    /** Regra da sua tela num <form data-sh-form>: devolve '' ou a frase do erro. */
    rule(form: HTMLFormElement, nome: string, regra: (valores: Record<string, any>) => string): void;
    /** Para enviar: '19:30'. Caixa e arquivo são listas; o arquivo recusado não vem. */
    values(form: HTMLFormElement): Record<string, any>;
    /** Para mostrar, como a pessoa leu: 'Salão', 'Terça, 12 de janeiro', '19h30'. */
    text(form: HTMLFormElement): Record<string, string>;
    text(valor: string): string;
  };
  /** shalom-ds-navigation.js: gaveta, menu suspenso e abas. */
  ShalomDSNavigation?: { version: string; closeAllMenus(): void; closeDrawer(el: Element): void; refresh(raiz?: ParentNode): void };
  /** shalom-ds-admin.js: a casca do sistema. */
  ShalomDSAdmin?: { version: string; setCollapsed(casca: Element, recolhida: boolean): void; closeMenu(casca: Element): void; refresh(raiz?: ParentNode): void };
  /** shalom-ds-feedback.js: aviso passageiro. */
  ShalomDSFeedback?: { version: string; wire: unknown; refresh(raiz?: ParentNode): void };
  /** shalom-ds-expressive.js: claro e escuro, luz, onda, stories. */
  ShalomExpressive?: { refresh(raiz?: ParentNode): void; setTheme(tema: 'light' | 'dark'): void; morph: { open: unknown; close: unknown } };
  /** shalom-ds-scene.js: a cena viva (data-sh-viva em sh-scene). play mexe; replay refaz a entrada. */
  ShalomScene?: { refresh(raiz?: ParentNode): void; play(cena: Element): void; replay(cena: Element): void };
  /** shalom-ds-chapel.js: o vitral. */
  ShalomChapel?: { refresh(raiz?: ParentNode): void; update(vitral: Element): void; art: unknown };
  /** shalom-ds-mosaic.js: o calendário em mosaico. */
  ShalomMosaic?: {
    version: string;
    mount(elemento: Element, opcoes?: ShalomMosaicOptions): ShalomMosaicCalendar;
    get(elemento: Element): ShalomMosaicCalendar | null;
    refresh(raiz?: ParentNode): void;
  };
  /** shalom-ds-icons.js */
  ShalomIcons?: { refresh(raiz?: ParentNode): void; base: string };
}

/** Um evento do calendário em mosaico. Datas em AAAA-MM-DD. */
interface ShalomMosaicEvent {
  id?: string;
  title: string;
  /** Nome curto para o bloco do mês. */
  short?: string;
  start: string;
  end?: string;
  time?: string;
  place?: string;
  type?: string;
  tone?: 'cool' | 'warm' | 'blush' | 'quiet' | 'deep' | 'plain';
  href?: string;
  highlight?: boolean;
}

interface ShalomMosaicOptions {
  events?: ShalomMosaicEvent[];
  types?: Record<string, { label: string; tone?: ShalomMosaicEvent['tone'] }>;
  view?: 'week' | 'month' | 'year';
  views?: Array<'week' | 'month' | 'year'>;
  date?: string;
  today?: string;
  weekStart?: 0 | 1;
  columns?: 'busy' | 'equal';
  count?: [string, string];
}

interface ShalomMosaicCalendar {
  setEvents(eventos: ShalomMosaicEvent[]): void;
  go(data?: string, visao?: 'week' | 'month' | 'year'): void;
  readonly state: { view: 'week' | 'month' | 'year'; date: string };
}
