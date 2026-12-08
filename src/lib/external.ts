/** Links para outros sites abrem em nova aba, mantendo o portfólio aberto. */
export function externalProps(href: string) {
  return /^https?:\/\//.test(href) ? { target: "_blank", rel: "noreferrer" } : {};
}
