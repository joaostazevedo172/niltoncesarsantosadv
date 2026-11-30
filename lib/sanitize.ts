// Sanitização dos campos do formulário antes de montar a mensagem.
// Remove caracteres de controle e invisíveis, normaliza espaços e limita o tamanho.
const CONTROLE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F​-‏‪-‮⁦-⁩﻿]/g;

export function limpar(valor: unknown, max: number, multilinha = false) {
  let s = String(valor ?? "").normalize("NFC").replace(CONTROLE, "");
  s = multilinha ? s.replace(/\r\n?/g, "\n").replace(/\n{3,}/g, "\n\n") : s.replace(/\s+/g, " ");
  return s.trim().slice(0, max);
}

export const LIMITES = { nome: 120, email: 160, assunto: 80, mensagem: 1500 } as const;
export const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;
