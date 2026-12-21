# Vinterversion (jul 2026) – tillfällig

Julversionen av startsidan från Figma ("Hemsida – portfolio" → sektionen
"Jul 2026 – julversion av startsidan"). Den ska tas bort efter jul.

## Återställningspunkt

Git-taggen `fore-vinter-2026` pekar på sidan som den var precis innan
vinterversionen lades till (commit `6e02a07`).

## Exakt vad som ändrades

**Nya filer** (finns bara för vintern):

- `css/winter.css` – all styling för julelementen
- `js/winter.js` – lägger in julelementen på startsidan
- `assets/winter/` – alla bilder (ljusslinga, tomteluva, snödriva, snögubbe-katt, snöfall)
- `WINTER.md` – den här filen

**Ändrad fil** (bara två rader, båda märkta `<!-- VINTER -->`):

- `index.html`
  - i `<head>`: `<link rel="stylesheet" href="css/winter.css?v=4" />`
  - sist i `<body>`: `<script src="js/winter.js?v=4"></script>`

Inga andra filer ändrades. Kontrollen-teckningen i footern döljs av
`css/winter.css` medan vintern är på och kommer tillbaka av sig själv
när filen tas bort.

## Vad som syns

- Blinkande ljusslinga överst, ovanför navigeringen
- Tomteluva på porträttet och på katten vid Stallbacken
- Snöfall över hela sidan (stängs av vid "reducera rörelse")
- Snödriva med en snögubbe-katt längst ned i footern (ersätter kontrollen)

## Ta bort efter jul

1. Ta bort de två raderna märkta `<!-- VINTER -->` i `index.html`
2. Radera `css/winter.css`, `js/winter.js`, mappen `assets/winter/` och `WINTER.md`

Eller med git: återställ bara vinterändringarna (resten av sidan kan ha
ändrats sedan dess):

```powershell
git rm -r css/winter.css js/winter.js assets/winter WINTER.md
```

…och ta sedan bort de två `<!-- VINTER -->`-raderna i `index.html`.
Kontrollera med `git diff fore-vinter-2026 -- index.html` att inget
vinter-relaterat finns kvar.
