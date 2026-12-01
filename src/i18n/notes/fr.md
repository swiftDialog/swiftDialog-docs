# French (fr) translation notes

## Style decisions

- **Register:** "vous" throughout.
- Default button labels follow the app's French strings (`fr.lproj`): "D'accord", "Annuler", "Plus d'information". The button itself is "le bouton « Plus d'informations »"; only the quoted label is singular.
- Numbers users type keep the decimal point (`72.3`, never `72,3`): swiftDialog parameters are comma-separated.
- Values users type stay in English: `weight=thin`, `alignment=left`, `size=small`, `true`/`false`, key names `Enter`, `Esc`, `return`.
- Option keys users type stay in English as list labels too (`size`, `color`); descriptive labels such as "mode de rendu" are translated.
- Proper names of external resources (GitHub repositories, blog posts) stay in English.
- Table descriptions of options, command-file commands and modifiers start with an infinitive ("Définir", "Afficher", "Remplacer"), never an imperative ("Définissez") or third person ("Définit"). Applied site-wide 2026-12-01.
- Kept in English (French Mac admins use them as is): le Dock (capital D, masculine), Self Service, LaunchAgent (after "agent de lancement" on first use), Payload, AppConfig, Apple Silicon. "Scripting OS X" and other resource names stay in English.
- Sidebar labels for Inspect Mode presets use the English preset names (Deployment, Cards, Compact List, Toast, Unified, Guidance), as the glossary requires.
- "boîte d'informations" for the info box everywhere (glossary updated; not "zone d'informations" or "encadré d'info").
- Arguments and modifiers named in prose get a noun: "L'argument `--imagecaption` permet…", "Le modificateur `searchable` ajoute…".

## Notes for reviewers

From the full translation, 2026-11-23:

- `advanced/inspect/ipc-contract-gap-analysis.md` (high priority): dense technical page. Several blockquotes were rewritten by hand after meaning drift in the draft. "écart" is used for "gap" throughout; "vitalité du processus" for "process vitality" may need review.
- `examples/showcase.md`: repository and resource titles left in English on purpose.

## Reviewer feedback

### 2026-11-24: native-speaker reviewer (annotated PDF of the getting-started and basic-use pages)

Applied in commit 9d1713a. Summary of points and outcomes:

- Missing full stops (introduction, title): accepted. The English source had the same gap; fixed there too.
- "paquet d'installation" for the .pkg, not "programme d'installation" / "installateur": accepted, applied site-wide, added to glossary.
- Jamf policy → "règle", not "politique"; trigger names "Inscription terminée, Check-in récurrent, Self Service": accepted, applied site-wide, added to glossary.
- "Apple Silicon", not "silicium Apple": accepted, added to the glossary's Keep in English list.
- `propriété=valeur` for the `property=value` placeholder (title): accepted; it's a pattern, not something users type.
- images, web-content and icon wording fixes: accepted, with two grammar corrections to the suggestions ("présent", "plus d'une image est spécifiée").
- "Objets iconiques" heading → "Spécifier des icônes au format JSON": accepted ("iconiques" meant "iconic").
- Overlay background "cadre": changed differently, to "carré arrondi". The English says "squircle"; the draft's "cercle" was wrong, and "cadre" means frame.
- Default button labels "D'accord", "Annuler", "Plus d'information": accepted; they match the app's French strings.
- Button symbol list labels `size`, `color` kept in English: accepted; "mode de rendu" stays translated, since "rendering mode" is not typed.
- "Kandji" → "Iru": accepted as an English source change, applied in all languages.
- Broken images on the icon page: also broken in English; not yet fixed.

### 2026-12-01: native-speaker reviewer, round 2 (annotated PDFs "SD Feedback part 2" and "part 3": advanced, operation, examples, reference pages)

Red text in the PDFs is the reviewer's corrected wording; red English in brackets is a note. Status: applied 2026-12-01 (uncommitted at time of writing). Outcomes are below the list of points. Points by page:

- Site-wide: stray `]` after many links ("Consultez [X](…)] pour plus de détails", Outset wiki, Installomator, showcase entries, updates page).
- `advanced/command-line-options`: table descriptions start with an infinitive (Définir, Afficher, Modifier, Remplacer, Ajouter, Activer, Spécifier, Imprimer, Toujours retourner); `--subtitle` "Afficher une ligne de texte secondaire sous le titre"; `--ontop` "Assure que cette fenêtre reste toujours au-dessus des autres fenêtres"; `--loginwindow` "Permet d'afficher une fenêtre de dialogue sur la fenêtre de connexion (nécessite un LaunchAgent approprié)."; heading "Mode inspection"; "Plein écran" (not "Écran plein"); window-size and layout links broken (raw `](/fr/advanced/window-size)` text).
- `advanced/command-file`: "La commande sleep 0.1…", "Les commandes sont envoyées en utilisant :"; same infinitive rule for descriptions (Remplacer, Déplacer, Supprimer, Placer, Charger, Définir, Incrémenter, Régler, Réinitialiser, Amener, Désactiver); progress "d'un cran" / "de n crans"; image "au carrousel"; bannertext "Définir le texte du titre de la bannière et activez le mode texte pour la bannière"; "Propriétés disponibles de listitem".
- `advanced/textfields`: missing full stops (two); "dans l'interface de l'application et dans les champs en sortie"; modifier descriptions as infinitives (Utiliser, Remplacer, Ajouter); "aux champs de type editor".
- `advanced/select-lists`: "Une étiquette peut être attribuée…"; heading "Champ de recherche"; "Le modificateur searchable / required / multiselect …"; "Style global"; "le swiftDialog" (article flagged).
- `advanced/item-lists`: "devient déroulante"; "une ou plusieurs entrées --listitem <text>".
- `advanced/timer-progress`: "lancée avec un minuteur qui se fermera la fenêtre…" (sic).
- `advanced/info-box`: "boîte d'informations" consistently; "sous la zone où l'icône est affichée".
- `advanced/background-images`: "redimensionne" lowercase (twice).
- `advanced/window-size`: "de ne pas pouvoir être déplacée"; "le Dock", "est positionné".
- `advanced/presentation`: "couleur de surlignement par défaut de l'utilisateur".
- `advanced/notifications`: "Réglage obsolète"; "compatibilité avec les versions précédentes, mais les notifications seront affichées via l'application principale Dialog.app. Ce mode de fonctionnement…"; "L'argument --identifier permet de cibler précisément les notifications simulées à supprimer."; "Assistant Dialog Banner / Alert"; "Payload", "Self Service" kept in English.
- `advanced/workflows`: "affichées"; "Choisir", "accéder"; "(de préférence) au nom (name) du champ, ou à son titre ou son étiquette (title/label)"; "Référencez et utilisez".
- `advanced/inspect-mode`: "un suivi en temps réel du système de fichiers macOS"; remove "désormais"; "dans la partie de configuration du mode inspection"; "(remplace les dimensions prédéfinies)"; "balayage"; "Activer automatiquement le bouton"; a bullet marker.
- `advanced/inspect/preset5`: "Portail Self Service"; "Permet :"; "URL simples et non authentifiées (… documentation)"; "via un MDM avec AppConfig".
- `advanced/inspect/preset6`: "Design épuré de style IntroStepContainer".
- `operation/exit-codes`: sidebar label not translated ("Exit-Codes" → "Codes de sortie"); code 5 "est sorti en utilisant la commande quit: dans le fichier de commandes"; code 10 "cmd+touche configurée pour quitter".
- `operation/login-window`: "Un agent de lancement (LaunchAgent)"; "L'outil open source Outset de Macadmins … sur la fenêtre d'ouverture de session".
- `operation/authorization`: "swiftDialog cherchera dans le domaine de préférences au.csiro.dialog une clé AuthorisationKey"; example restored to `dialog --key "password"`; "merci à Installomator".
- `operation/command-q`: sidebar label should be "Comportement de Cmd+Q" (or "Cmd+Q"); write "Cmd+x" in the same style as "Cmd+Q"; "Cmd+".
- `operation/builtin-variables`: "poste"; example restored to the English command.
- `operation/dialogcli`: "indicateur --link", "un lien symbolique /usr/local/bin/dialog".
- `operation/gotchas`: sidebar label should be "Pièges à éviter"; "et que l'application n'a pas les droits d'écriture sur le fichier de commandes"; 3.1.1 behaviour-change section rewordings ("Retour des valeurs dans tous les cas", "quelles que soient les raison de l'arrêt de l'application", "Cela concerne les causes d'arrêt suivantes :", "du Dock", "à l'intérieur du cadre de l'écran"); headings "Modifier la légende des images via le fichier de commande ne fonctionne pas", "Les actions de clavier de la barre de boutons ne fonctionnent pas"; "du Preset 5"; Inspect group-header problem sentence.
- `examples/showcase`: "Scripting OS X"; extra `]` on several entries.
- `examples/demo-scripts`: "All links in this section are broken"; "references/" line "appears twice".
- `reference/updates`: extra `]`.
- `builder` page: remove stray word "dialog" at the end of a sentence.

Outcomes:

- Accepted as suggested: almost all wording changes above, on every page listed.
- Infinitive rule: accepted and applied beyond the marked lines (39 table cells across command-line-options, command-file, textfields, workflows and the 3.1.0 release notes).
- Changed differently: `--ontop` "Maintenir la fenêtre au-dessus des autres fenêtres" (the suggested "Assure que…" breaks the infinitive rule); `--loginwindow` "Afficher la boîte de dialogue sur la fenêtre de connexion…" (same reason); "Définir… et activer le mode texte" (suggestion mixed "activez"); "quelle que soit la raison de l'arrêt" (suggestion had "les raison"); timer "un minuteur qui fermera la fenêtre" (suggestion had "se fermera la fenêtre"); select lists "swiftDialog affichera" rather than "le swiftDialog"; exit codes 5 and 20 given a subject ("swiftDialog s'est fermé…"); gotchas heading "du préréglage 5" rather than "du Preset 5", to match the preset page titles.
- Kept "Mode d'inspection" (the reviewer's heading had "Mode inspection"): the rest of the site, the sidebar and the reviewer's own unmarked text use "mode d'inspection". Open: ask the reviewer whether they want "mode inspection" site-wide.
- Rejected: "references/ appears twice" on the demo scripts page. The two lines are for two different skills (Codex and Claude); the English text is the same for both.
- Also fixed, not raised by the reviewer: "Intervalle" (was "Interval"), "modifiable" (was "modificable"), "Notes" table header, stray full stops in the bundle-identifier table, "Installation d'applications simple" heading (was "Programme d'installation de base"), sidebar preset names ("Grillage" for Toast was wrong).
- Not French-specific, fixed in English and every language: stray `]` after links (123 in fr/de/es/ja/pt-br, plus ~130 related bracket and link breaks found with the same check); indented code blocks translated by the model (authorization, builtin-variables, presentation, window-size) are now fenced in English and restored in every language; demo-scripts links now point to github.com/swiftDialog/demo (they were relative to the demo repo's README and broken in every language); English `--bannertitle` paragraph (missing word, link to a non-existent page); missing quote in `echo "list: show"` / `echo "list: hide"` and `command+n`.
- Still open: broken images on the icon page (English too).
