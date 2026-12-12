# Proprigo v1.9.0 — 11 améliorations

## Client
- **Avec qui ?** À la réservation, le client choisit une intervenante déjà venue chez lui (sa préférée est cochée d'office) ou « Peu importe ». Les créneaux ★ montrent quand elle est libre.
- **Pourboire** sur un ménage terminé (2, 5, 10 € ou autre, jusqu'à 50 €), dans les 30 jours. Payé par carte (Stripe), reversé à 100 % : ajouté au versement des indépendantes, dans l'export de paie des salariées. L'intervenante est prévenue (e-mail + notification).
- **Rappel la veille** à partir de 17 h (plus jamais la nuit) : e-mail + notification, au client (« pensez aux clés ou au code ») et à l'intervenante.

## Intervenante
- **Documents qui expirent** (titre de séjour, attestation URSSAF : 6 mois par défaut, assurance) : date « valable jusqu'au », alertes à 30 jours et 7 jours (elle + vous), et à l'expiration plus de nouvelles missions jusqu'à validation de la nouvelle version. Bouton « Envoyer la nouvelle version ».
- **Relevé mensuel** (Mes gains › Historique › 📄 Relevé) : missions, heures, bonus Platine, pourboires, versements reçus ; imprimable en PDF.
- **Langues** : français, português, español, العربية (de droite à gauche), choix en haut de l'espace. Les messages, consignes et adresses ne sont jamais traduits ; les messages rapides envoyés au client restent en français.
- **Itinéraire de la journée** : Google Maps avec toutes les adresses du jour dans l'ordre (à partir de 2 missions).

## Admin
- **Absence non prévenue** (bouton sur la réservation, le jour même ou après) : la mission repart à attribuer, l'intervenante est prévenue, et pas de Platine pendant 6 mois.
- **Paie des salariées** (Paiements › CSV) : ménages, heures, dont dimanches et jours fériés, niveau, prime Platine, pourboires, absences, congés.
- **Virement groupé SEPA** : l'indépendante enregistre son IBAN (vérifié, vous êtes prévenu à chaque changement) ; un fichier à importer dans votre banque ; puis « tout marquer versé ». Ajoutez l'IBAN de Proprigo dans `config/entreprise.json` (champs `iban` et `bic`).
- **Notes partagées** : une note sur un client peut être montrée à l'intervenante sur ses missions chez lui (« 📝 À savoir »), jamais au client.

# v1.9.1 — tarif des indépendantes
- Tarif proposé par défaut aux nouvelles indépendantes : 23 € de l'heure (au lieu de 24 €).
- Le responsable peut changer le tarif d'une indépendante (Équipe › sa fiche), avec son accord ; elle est prévenue par e-mail.
- Historique des tarifs : chaque ménage est payé au tarif du jour où il a été fait (pas de baisse rétroactive).

## v1.9.2 — prix plus concurrentiels, intervenantes à 22 €

- Ménage à domicile : 36 € de l'heure en Île-de-France (avant 37 €), 34 € ailleurs.
- Abonnement chaque semaine ou toutes les 2 semaines : −10 % (avant −5 %), soit 32,40 € de l'heure. L'étiquette affichée suit la valeur réglée dans « Tarifs et zones ».
- Grand nettoyage : 44 € (avant 42 €), 40 € hors IDF.
- Bureaux : 36 € HT de l'heure en IDF (43,20 € TTC), 34 € HT ailleurs (40,80 € TTC).
- Airbnb : studio 99 €, T2 125 €, T3 152 €, maison 205 € (IDF) ; 93 / 121 / 146 / 195 € ailleurs.
- Tarif proposé aux nouvelles indépendantes : 22 € de l'heure (inscription, ajout par le responsable, aide « Combien vais-je gagner ? »).
- Les réservations déjà faites gardent leur prix. Les indépendantes déjà inscrites gardent leur tarif.
- Attention : si des prix ont déjà été enregistrés dans Administration → Tarifs et zones, ce sont eux qui s'appliquent. Il faut alors y mettre les nouveaux prix.

## v1.9.3 — prêt pour la SASU

- Nouveau modèle `config/entreprise.sasu.exemple.json` : raison sociale, SASU, capital, RCS, SIRET, président, contact, hébergeur.
- Page Mentions légales remplie automatiquement depuis `config/entreprise.json` (le texte « Projet de texte » disparaît quand tout est rempli). L'IBAN et le BIC ne sont jamais affichés.
- Factures et avoirs : « PROPRIGO, SASU au capital de … », RCS et SIRET (déjà gérés, vérifiés par un test).
- La SASU peut rester en franchise de TVA sous 37 500 € par an ; passer `regimeTVA` à « normal » le jour où elle facture la TVA.

## v1.9.4 — corrections d'écrans, étoiles, mode clair, anglais

- Ménage terminé côté client : plus de « Prêt à commencer 0 sur 5 » ; « Ce qui était prévu » si rien n'a été coché.
- Badge « Votre préférée » et bouton « Signaler un problème » ne débordent plus sur téléphone.
- Espace intervenante : le choix de langue est lisible (texte foncé sur fond blanc).
- Mode clair toujours, même si le téléphone est en mode sombre.
- Petites étoiles brillantes en arrière-plan (fixes si le téléphone limite les animations).
- Anglais ajouté pour les intervenantes (avec français, portugais, espagnol, arabe), dates de la semaine et des gains comprises.
- Espace responsable : sa propre page d'aide (tâches courantes de l'administration) au lieu des questions des clients.
- Aide client : la garantie « On revient » sous 48 h est expliquée.

## v1.9.5

- Étoiles de l'arrière-plan plus grandes et plus visibles, plus coupées au bord de l'écran.

## v1.9.6

- Liens Entreprises, Syndics et Agences immobilières en haut : dans le menu et sous le formulaire de l'accueil.
- « ? » et « 48 h » ne passent plus seuls à la ligne.

## v1.9.7

- Accueil : « Vous êtes un professionnel ? » remonté juste après le choix des prestations, avant le code postal.
- Prix avec centimes affichés proprement (43,20 € au lieu de 43,2 €).

## v1.9.8

- Menu : « Particuliers » ajouté, avant Entreprises, Syndics et Agences immobilières.
- « Devenir intervenante » devient « Travailler avec nous » (menu, bas de page, connexion, inscription) ; la page de recrutement précise que femmes et hommes sont les bienvenus.
- Sur ordinateur, le menu tient sur une ligne (icônes seulement sur téléphone).

## v1.9.9

- Espace intervenante, « Ma semaine » sur téléphone : calendrier en pastilles, une icône par type de ménage (🏠 ménage, 🧳 Airbnb, 🧽 grand nettoyage, 🏢 bureaux), nombre de missions du jour, 🌴 pour les congés. On touche un jour pour voir ses missions.
- Les zips ne contiennent plus de dossier .git.

## v1.9.10

- Réservation côté client : l'étiquette suit le ménage en direct (« 🚶 En route », « 📍 Arrivée », « 🧽 En cours ») au lieu de rester sur « Confirmée ».
- Quand le ménage a commencé sans tâche cochée : « Ménage commencé » au lieu de « Prêt à commencer ».
- Message « … est arrivée chez vous, le ménage va commencer. »
- Une fois l'intervenante partie, plus de lien « Annuler » ni « Modifier » ; le serveur refuse l'annulation après l'arrivée (test ajouté).
- Correction : rond vide affiché au-dessus du message de suivi.

## v1.9.11

- Après un bouton ou la mise à jour automatique (toutes les 15 s), la page garde sa position : elle ne remonte plus en haut et ne « saute » plus.
- Les étapes animées (Réservé → Terminé) ne se rejouent plus à chaque mise à jour.
- Correction : l'animation des étoiles de fond modifiait celle des petites étincelles des illustrations.

## v1.9.12

- Mise à jour automatique silencieuse : toutes les 15 s, l'appli vérifie en arrière-plan si quelque chose a changé ; si rien n'a changé, l'écran ne bouge pas du tout (avant, la page était redessinée à chaque fois).

## v1.10.0 — devis professionnels

- Admin, « Devis professionnels » (toujours visible dans « À traiter ») : pour chaque demande, « 📝 Faire le devis » (prestation, heures par passage, prix de l'heure, fréquence, date de début, message), total calculé en direct, « 📨 Envoyer le devis par e-mail ».
- Numéro de devis D2026-0001…, valable 30 jours, avec vos mentions (raison sociale, SIRET, TVA ou franchise).
- Le client reçoit un e-mail avec un lien : il voit le devis, peut l'imprimer ou l'enregistrer en PDF, et l'accepte en ligne (« Bon pour accord » avec son nom) ou répond par un message.
- Vous êtes prévenu par e-mail ; la demande passe à « ✅ Accepté par … le … » ou « Refusé », avec la réponse du client. Devis modifiable et renvoyable tant qu'il n'est pas accepté. « Classer sans suite » remplace « Traitée ».

## v1.10.1

- Ménage terminé côté client : « ✅ Ce qui a été fait » au lieu de « Ce qui était prévu ».
- Note en pastilles rondes, 5 étoiles proposées d'office ; le client change s'il veut et valide avec « ⭐ Envoyer ma note » (rien n'est envoyé sans son clic).
- Pourboire juste après la note, en cercles 2 €, 5 €, 10 €, Autre ; « Pas satisfait ? On revient » ensuite.
- Accueil : le suivi du jour du ménage ne redessine plus l'écran si rien n'a changé.

## v1.11.0 — après le devis accepté : planifier et faire payer

- Devis accepté : bouton « 📅 Planifier les passages » (adresse, premier passage, heure, nombre de passages ; les dates suivantes se calculent selon la fréquence, 2 fois par semaine = lundi/jeudi…).
- Un espace client est créé pour l'entreprise s'il n'existe pas (lien « Créer mon mot de passe », valable 7 jours).
- Le client reçoit les dates par e-mail et paie par carte dans son espace : passage par passage, ou « 💳 Tout payer en une fois ». Une facture par passage, l'intervenante est choisie après le paiement.
- Le devis passe à « 📅 N passages planifiés ».

## v1.11.1

- « Mes réservations » : l'historique est replié (« 📜 Historique · N ménages · Afficher ») ; seul le dernier ménage terminé à noter (ou encore sous garantie 48 h) reste visible.
- Pourboire replié : « 💝 Laisser un pourboire à … », petits cercles 2 €, 5 €, 10 €, Autre à l'ouverture.

## v1.12.0 — prêt pour l'ouverture

- **Effacer les données de test** (Admin → Suivi, responsable seulement) : réservations, paiements, factures, devis, messages et photos d'essai ; option comptes de démo et comptes clients de test. Sauvegarde automatique juste avant, confirmation « EFFACER ». La prochaine facture repart à F2026-000001. Refusé dès que Stripe est en mode réel (clé sk_live).
- **Virement pour les entreprises** : un client passe en « virement en fin de mois » (Admin → Paiements, ou au moment de planifier un devis). Ses passages sont confirmés sans carte. Début de mois : « 🧾 Facturer octobre » crée une facture par passage et envoie un relevé (référence PROPRIGO-R0001, IBAN, échéance 30 jours). « 💶 Virement reçu : marquer payé » à réception. Le client voit ses relevés dans « Mes réservations » et peut les imprimer en PDF.
- **Intervenant au masculin** : choix Femme / Homme à l'inscription, à la création par le responsable et dans la liste « Équipe ». Les textes côté client s'accordent (« Intervenant vérifié », « votre intervenant préféré », « est arrivé »…).
- **Version anglaise pour les clients** : bouton « 🇬🇧 English » dans le menu pour les visiteurs et les clients (mémorisé). Accueil, pages pros, réservation, mes réservations, logements, compte, aide et dates traduits. L'admin reste en français ; e-mails, CGV et mentions légales restent en français.

## v1.12.1 — devis : le client fait tout seul, de l'accord au paiement

- En acceptant le devis, le client indique l'adresse, le premier passage, l'heure (et le nombre de passages si c'est régulier), choisit le mot de passe de son espace et signe. Les passages sont créés, il est connecté à son espace, puis envoyé directement au paiement par carte (passages du mois à venir).
- Si vous avez coché « Proposer aussi le paiement par virement » dans le devis, il peut choisir le virement : relevé en fin de mois, rien à payer tout de suite.
- S'il a déjà un espace avec cette adresse e-mail, les passages y sont ajoutés.
- Les formulaires de demande de devis expliquent les 3 étapes ; pas besoin de créer un compte avant.
- Vous êtes prévenu par e-mail ; le devis passe directement à « 📅 N passages planifiés ».

## v1.12.2 — prélèvement SEPA par Stripe pour les entreprises

- Devis : la case « Proposer aussi le prélèvement SEPA en fin de mois » permet au client de choisir « Par prélèvement » en acceptant. Il est envoyé sur la page Stripe : il saisit son IBAN et accepte le mandat SEPA (Stripe garde le mandat et lui en envoie une copie). Ses passages sont confirmés dès que Stripe confirme le mandat.
- Admin → Paiements : « Prélèvement SEPA (invitation par e-mail) » pour un client existant ; il reçoit un lien vers la page « Prélèvement » de son espace.
- Début de mois : « 🧾 Facturer » crée les factures, envoie le relevé et lance le prélèvement automatiquement. Le relevé passe à « Payé » tout seul quand Stripe confirme (quelques jours). Prélèvement rejeté : vous et le client êtes prévenus, bouton « 🔁 Relancer le prélèvement ».
- Stripe (une fois) : activer « Prélèvement SEPA » dans Paramètres → Moyens de paiement, et ajouter l'événement payment_intent.payment_failed au webhook.

## v1.13.0 — tableau de bord du mois

- Admin → Chiffres, en haut : chiffre d'affaires, marge (en € et en %), ménages faits, heures, panier moyen, clients servis, avec la comparaison au mois précédent (▲ / ▼).
- « Où va l'argent » : part des intervenantes, des frais (paiement, produits, linge) et de votre marge.
- Ce qui est encore prévu dans le mois (ménages réservés pas encore faits).
- Clients : servis, nouveaux, qui reviennent, comptes créés, abonnés.
- Graphique des 6 derniers mois et détail par prestation. Choix du mois en haut à droite.
- Marge calculée avant cotisations, impôts et frais fixes ; tarif réel de chaque indépendante (historique compris), coût horaire des salariées depuis config/couts.js ; en franchise de TVA, chiffre d'affaires = prix payé.

## v1.13.1 — Audit complet

- Sécurité : l'adresse IP du visiteur ne peut plus être falsifiée (anti-abus fiable).
- Sécurité : 5 inscriptions maximum par heure et par adresse IP.
- Sécurité : le site ne peut plus être affiché dans une autre page (anti-clickjacking) ; HTTPS forcé (HSTS) en production.
- Vitesse : index ajoutés à la base de données (réservations, factures, messages, photos).
- Correction : erreur JavaScript sur la page de connexion après la page d'accueil.
- Accessibilité : libellé ajouté sur le choix de l'intervenant favori.
- CGV : nouvel article 4 bis « Clients professionnels » (devis, prélèvement/virement, 30 jours, pénalités, 40 €).
- Partage : description pour Google et image d'aperçu (WhatsApp, Facebook, SMS…) avec `og.png`.

## v1.13.2 — Notifications début et fin de ménage

- Le client reçoit maintenant une notification sur son téléphone quand le ménage commence et quand il est terminé (avant : e-mail seulement).

## v1.13.3 — Invitation à activer les notifications

- Une petite fenêtre « 🔔 Activer les notifications / Plus tard » s'affiche :
  - pour le client, juste après sa réservation (écran « C'est réservé ! » ou retour du paiement) ;
  - pour l'intervenante, à l'ouverture de son espace.
- Un appui sur « Activer » affiche la demande officielle du téléphone.
- Jamais affichée si c'est déjà activé ou bloqué ; redemandée au plus une fois par semaine, 3 fois maximum.
- Traduite pour les intervenantes (pt, es, ar, en) et les clients (en).

## v1.13.4 — Options de réservation plus claires

- Grand nettoyage : vitres, four et réfrigérateur ne sont plus proposés en option payante (ils sont déjà compris). Un encadré vert le rappelle. Le serveur refuse aussi de les facturer.
- Les options s'appellent « Options en plus », avec la phrase « Chaque option ajoute du temps au ménage, au même prix de l'heure ».
- Chaque option affiche « +1 h de ménage, soit +36 € » et la durée totale s'affiche (ex. 4 h = 3 h + 1 h d'options).
- Case matériel : « on apporte aspirateur et produits » (au lieu de « l'intervenante »).

## v1.14.0 — Synthèse pour le comptable

- Admin › Paiements : nouveau bouton « Synthèse pour le comptable (PDF) ».
- Une page par mois, à enregistrer en PDF :
  1. ventes par taux de TVA (HT, TVA collectée, TTC), factures moins avoirs, pour la déclaration de TVA ;
  2. encaissements par moyen (carte, prélèvement SEPA, virement) et remboursements ;
  3. créances : relevés entreprises impayés à la fin du mois ;
  4. charges : frais Stripe estimés, intervenants indépendants payés, pourboires reversés, heures des salariés ;
  5. liste des fichiers à joindre (factures, paiements, paie) et des pièces à récupérer ailleurs.
- Réservé au responsable (pas au rôle planning).

## v1.14.1 — Informations de la SASU

- config/entreprise.json rempli : PROPRIGO, SASU au capital de 500 €, siège au 33 avenue Philippe-Auguste, 75011 Paris (Sofradom), président Adel OULED SAID, contact par e-mail uniquement (pas de téléphone affiché).
- À compléter avec le Kbis : siret et rcs. Avec le compte Shine : iban et bic.

## v1.15.0 — Audit du moteur d'attribution

- Heures et codes postaux : une heure mal écrite (« 9h30 », « 25:00 ») ou un code postal invalide ne fausse plus aucun calcul ; la mission n'est simplement proposée à personne.
- Plafond de 10 h de travail par jour et par intervenant (en plus des 3 missions maximum), conformément à la durée maximale légale.
- Bureaux : les créneaux de l'intervenant préféré vont de 6 h à 22 h, comme la réservation (avant : 7 h à 20 h seulement).
- Nouvelle alerte à l'équipe : un ménage payé encore sans intervenant 48 h puis 12 h avant déclenche un e-mail et une notification aux responsables, une seule fois par palier. Juste avant, l'attribution automatique est retentée.
- Vérifié et sans changement : les droits (accepter ou refuser exige d'être l'intervenante concernée, attribuer exige l'administration), l'absence de conflit entre deux acceptations simultanées (calcul synchrone, sans interruption possible), les propositions n'envoient jamais l'adresse (seulement le code postal).

## v1.16.0 — Côté client : agenda et pause vacances

- « 📅 Ajouter à mon agenda » sur chaque ménage à venir : agenda iPhone, Mac ou Outlook (fichier .ics, heure de Paris, rappel la veille) ou Google Agenda.
- « Mettre en pause (vacances) » sur un ménage régulier : le client choisit du … au … (3 mois maximum). Les ménages de la période sont retirés et remboursés, l'intervenant est prévenu, la récurrence reprend ensuite avec le même intervenant. Impossible pour un ménage à moins de 24 h.
- Les ménages retirés s'affichent « En pause (vacances) ».
- Traduit en anglais pour les clients.
- Correction : la date de paiement d'un pourboire suit l'horloge de l'appli (le total « ce mois-ci » de l'intervenant reste juste).
- Tests : trois tests dépendaient du mois réel ; ils suivent maintenant l'horloge de l'appli.

## v1.17.0 — Jardinage

- Nouvelle prestation « Jardinage » : 42 € TTC de l'heure en Île-de-France (38 € ailleurs), de 2 à 8 h, créneaux de 8 h à 18 h.
- TVA à 20 % sur les factures (règle des petits travaux de jardinage), crédit d'impôt pour les particuliers une fois Proprigo déclaré services à la personne (plafond à part de 5 000 € par an), présent sur l'attestation annuelle.
- Matériel du client (tondeuse, taille-haie, sacs) : pas d'option matériel. Checklist par défaut : tonte, haies et arbustes, désherbage, feuilles, déchets verts en sacs.
- Intervenants volontaires seulement : case « J'accepte aussi le petit jardinage » dans leur compte, ou case 🌿 dans l'admin. Le moteur ne propose le jardinage qu'à eux.
- Accueil : carte « Petit jardinage » sous les quatre prestations. Admin › Tarifs : prix du jardinage modifiable. CGV : article 2 complété.
- Une grille de prix déjà enregistrée garde ses valeurs ; le jardinage y est ajouté à son prix par défaut.

## v1.17.1 — Métier de l'intervenant : ménage, jardinage ou les deux

- À l'inscription, le candidat choisit « Vous proposez : du ménage / du petit jardinage / les deux ».
- Dans son compte, rubrique « Mon métier », il peut changer à tout moment.
- Dans l'admin, un menu « Métier » remplace la case 🌿 (et le formulaire de création d'un intervenant le demande aussi).
- Le moteur respecte ce choix : un jardinier seul ne reçoit ni ménage ni bureaux ; un intervenant « ménage » ne reçoit pas de jardinage.
- Les intervenants déjà inscrits restent « ménage ».

## v1.17.2 — Vérification de l'audit n°2 (sécurité, logique métier, données)

Déjà en place (vérifié dans le code) :
- Aucun secret dans le code (Stripe, Resend, FCM lus dans les variables d'environnement) ; sessions de 32 octets aléatoires ; aucun mot de passe écrit dans les journaux.
- Requêtes SQL : toutes avec des `?` ; les rares morceaux insérés dans le texte sont des constantes du code ou des numéros créés par le serveur.
- Lien de calendrier Airbnb/Booking : https seulement, domaines des plateformes seulement, adresses internes refusées (SSRF), pas de redirection, 10 s maximum, 1 Mo maximum.
- Réservation non payée jamais attribuée automatiquement (`engine.assign`, `retryPending`, alerte « sans intervenant »).
- Appels Stripe limités à 15 s ; e-mails avec nouvel essai puis file d'attente, jamais d'erreur renvoyée au client.
- Prix figé sur la réservation et la facture ; recalculé seulement quand le client modifie lui-même ses heures.
- Migrations : chaque colonne ajoutée seulement si absente ; démarrage deux fois sur la même base testé.

Corrigé :
- En production, l'attribution manuelle par l'admin refusait les ménages d'entreprise payés au mois (virement ou prélèvement SEPA) : ils sont maintenant acceptés ; non payé, paiement échoué ou simulé restent refusés. Test `attribution-pro`.

## v1.17.3 — Retours sur téléphone (réservation et facture)

- Paiement : la phrase « J'accepte les conditions générales de vente et la politique de confidentialité » s'affiche sur une ou deux lignes normales (avant, les liens étaient coupés en colonnes).
- Date : un calendrier à la semaine, comme dans l'espace intervenant (flèches ‹ ›, jour d'aujourd'hui entouré, jours passés grisés, réservation jusqu'à 4 mois).
- Heures : rangées par Matin / Après-midi / Fin de journée. Les étoiles sur chaque bouton sont supprimées : si l'intervenante choisie est libre partout, une seule phrase l'indique ; sinon un petit point orange marque ses créneaux.
- Facture déjà réglée : « Total payé » au lieu de « Total à payer » (« Total à payer » reste seulement pour un virement pas encore reçu).
- Facture : la phrase « attestation fiscale … à confirmer par l'expert-comptable » est retirée (elle promettait un crédit d'impôt pas encore ouvert). Le texte officiel s'affichera dès la déclaration services à la personne enregistrée dans l'admin.
- Adresse : « 12 rue » seul est refusé ; il faut le numéro et le nom de la rue.

## v1.17.4 — Calendrier de réservation avec icônes (comme l'espace intervenant)

- Chaque jour montre l'icône du ménage : 🏠 ménage, 🏢 bureaux, 🧳 Airbnb, 🧽 grand nettoyage, 🌿 jardinage ; le numéro du jour s'affiche dessous.
- Les ménages déjà prévus du client apparaissent sur leur jour (pastille de couleur, chiffre orange s'il y en a plusieurs).
- Le jour choisi est entouré en bleu avec l'icône du service réservé ; légende des icônes sous la semaine.
- Sous le calendrier : le détail du jour (la nouvelle réservation et les ménages déjà prévus, avec un lien vers « Mes réservations »).

## v1.17.5 — Réservation : choix du service sur une page à part

- Page 1 « Quel service ? » : seulement le logement (s'il y en a) et les 5 choix, puis « Continuer ».
- Page 2 « Votre ménage / Votre jardinage » : rappel du service choisi (bouton « Changer »), durée ou taille, matériel, fin de bail, options, tâches, photos avant/après.
- « Retour » depuis la date ramène aux détails ; « Modifier » dans le résumé aussi.

## v1.17.6 — « Mon planning » dans Mes réservations ; tâches avant les options

- En haut de « Mes réservations » : carte « Mon planning », la semaine en pastilles avec une icône par ménage (🏠 🏢 🧳 🧽 🌿), flèches ‹ › pour changer de semaine, nombre de ménages de la semaine.
- Elle s'ouvre sur la semaine du prochain ménage. Toucher un jour affiche ses ménages (heure, statut, intervenant, « à payer ») ; toucher un ménage fait défiler jusqu'à sa fiche complète, qui s'éclaire un instant.
- Jour vide : « Rien de prévu ce jour-là » avec un bouton « Réserver ce jour » (la date est déjà choisie dans la réservation).
- Page des détails de la réservation : « Ce qui doit être fait » passe avant « Options en plus ».

## v1.17.7 — Étape « Où et quand ? » plus claire

- Ordre : d'abord « 📍 Adresse du ménage » (adresse puis code postal), ensuite « 🗓️ Jour et heure d'arrivée » dans un seul cadre : la semaine, puis les heures juste en dessous (Matin / Après-midi / Fin de journée).
- Le jour choisi est un rond bleu avec son numéro (plus d'icône ni de carte « Choisissez l'heure plus bas ») ; les jours où le client a déjà un ménage gardent leur icône, et une petite ligne « Déjà prévu ce jour-là » s'affiche si besoin.
- En bas du cadre, un récapitulatif : « ✓ Ménage le jeudi 3 décembre à 10:00 ».
- Heures sur 4 colonnes au lieu de 3 : la liste est plus courte.

## v1.18.0 — Attribution manuelle et vraie distance entre deux ménages

- Admin, onglet « À traiter » : interrupteur « Attribution des ménages » Automatique / Manuelle (responsable seulement).
  - Manuelle : l'appli ne propose plus rien toute seule. Chaque nouvelle réservation payée envoie une alerte (e-mail + notification) une seule fois, et apparaît dans « À traiter » quelle que soit sa date. Exception : un ménage récurrent garde son intervenante salariée habituelle si elle est libre.
  - « Choix automatique » dans la liste fonctionne toujours, à la demande.
  - Retour en Automatique : les réservations en attente sont proposées tout de suite.
- Aucune réservation perdue à cause de la distance : le client réserve partout en Île-de-France ; dans l'admin, la liste montre toutes les intervenantes libres, même loin, de la plus proche à la plus éloignée (sans alerte ⚠️ : la distance écrite suffit).
- Distance corrigée : elle se calcule depuis le ménage d'avant (ou jusqu'au ménage d'après) le même jour ; sans autre ménage ce jour-là, depuis chez l'intervenante. La liste de l'admin l'écrit : « 3 km de son ménage de 10:00 (75011) » ou « 2 km de chez elle ».
- En automatique : pas d'enchaînement à plus de 10 km d'un ménage à l'autre (en plus des 25 km maximum depuis chez elle).

## v1.18.1 — Intervenants en coopérative (entrepreneur-salarié, CAE)

- Nouveau choix pour les intervenants indépendants : « Auto-entrepreneur » ou « En coopérative (entrepreneur-salarié) », avec le nom de la coopérative.
  - À l'inscription (avec une explication courte), dans « Mon compte » (« Mon statut d'indépendant »), et dans l'admin (fiche de l'intervenant et création d'un compte).
- Pour l'attribution, rien ne change : un intervenant en coopérative est un indépendant, libre d'accepter ou de refuser, payé au tarif horaire convenu.
- Pièces demandées en coopérative : identité, RIB de la coopérative, assurance RC pro, attestation de la coopérative (contrat CESA ou attestation d'accompagnement). Pas de SIRET ni d'attestation URSSAF personnels.
- Étape de recrutement adaptée : « Contrat avec la coopérative » au lieu de « SIRET et attestation URSSAF ».
- Pas d'option dans le ménage pour les salariés de Proprigo (le choix n'existe que pour les indépendants).

## v1.18.2 — Tarif conseillé des indépendants : 20 €

- Inscription d'un intervenant indépendant ou en coopérative : la case « Votre tarif horaire, facturé à Proprigo » est préremplie à 20 € (avant : 22 €). Il reste libre de mettre un autre montant (15 à 40 €).
- Admin, création d'un compte : exemple du tarif à 20 €.

## v1.18.3 — Correction : « Stripe capture failed: idempotency_key_in_use »

- Cause : deux messages Stripe pour le même paiement arrivaient en même temps et tentaient d'encaisser ensemble ; Stripe répondait au second « encaissement déjà en cours ». Aucun paiement perdu ni débité deux fois, mais une erreur dans les journaux et Stripe renvoyait le message plus tard.
- Correction : sur le serveur, un même paiement n'est traité qu'une fois à la fois (le second message attend le premier) ; et si Stripe répond « déjà en cours », on attend quelques secondes que l'encaissement se termine au lieu de signaler une erreur. Un vrai refus de carte reste une erreur. Test `stripe-capture-occupee`.

## v1.18.4 — Compteur de la part hors services à la personne (limite 30 %)

- Nouveau calcul `sapShare(mois)` : chiffre d'affaires HT du 1er janvier à la fin du mois choisi, séparé entre services à la personne (ménage, grand nettoyage, jardinage) et hors services à la personne (bureaux, Airbnb). Les avoirs sont déduits.
- Niveaux : « ok » sous 25 %, « attention » de 25 à 30 %, « dépassé » au-dessus de 30 %. Indique aussi la marge encore possible hors SAP avant 30 %.
- Admin, onglet Paiements : carte avec le pourcentage, une barre colorée (verte, orange, rouge) et le montant encore possible.
- Synthèse comptable imprimable : nouveau bloc « Part hors services à la personne ».
- Alerte e-mail au responsable, une seule fois par an à 25 % puis à 30 % (seulement après la déclaration SAP et au-delà de 3 000 € HT de CA).
- Route `GET /api/admin/sap-share?month=AAAA-MM` (responsable seulement).
- Test : `test/part-hors-sap.test.js` (141 tests au total).

## v1.18.5 — Ménage passé sans être terminé dans l'appli

- **Espace intervenante** : pour un ménage dont la date est passée et qui n'a pas été commencé, un bouton « ✓ Je l'ai fait : prévenir Proprigo » remplace le message « les boutons apparaîtront le jour de la mission ». Le responsable reçoit un e-mail. Le ménage n'est pas compté tant que l'équipe n'a pas confirmé.
- **Admin, À traiter** : nouvelle ligne pour chaque ménage passé non terminé, avec trois boutons : « ✓ Confirmer : fait », « 📅 Déplacer », « Absence non prévenue ».
- **Admin, Réservations** : bouton « 📅 Déplacer » sur tout ménage pas encore terminé ni annulé, et « ✓ Fait » sur un ménage passé.
- **Confirmer : fait** : le ménage passe « terminé » (paie de l'intervenante, parrainage, demande d'avis au client).
- **Déplacer** : nouvelle date et heure à venir, même prix, rien à payer en plus. La même intervenante est gardée si elle est libre ; sinon le ménage repart à attribuer. Client et intervenante prévenus par e-mail.
- Routes : `POST /api/worker/missions/:id/late-done`, `POST /api/admin/bookings/:id/done`, `POST /api/admin/bookings/:id/move`.
- Test : `test/menage-passe.test.js` (142 tests au total).

## v1.18.6 — Correctif accueil

- Page d'accueil : la carte « Jardinage » affichait « undefined » à la place du prix. Elle affiche maintenant le tarif (42 € / h en Île-de-France).

## v1.19.0 — Compte comptable et pack comptable du mois

- **Compte « comptable »** : dans Admin › Comptes de l'équipe, le responsable choisit « Comptable » comme type de compte. Ce compte voit une seule page, « Comptabilité PROPRIGO » : chiffres du mois, synthèse, factures, paiements, versements aux intervenantes et paie, en lecture seule. Toute autre page ou action de l'admin lui est refusée (planning, clients, remboursements, réglages…). Il ne reçoit pas les alertes du responsable.
- **Pack comptable du mois (.zip)** : un seul fichier avec LISEZ-MOI, la synthèse, les factures en CSV, toutes les factures imprimables (un fichier par pièce et un fichier groupé), les paiements, les versements aux intervenantes et la paie des salariées. Bouton « Tout le mois pour le comptable (.zip) » dans Admin › Paiements, et sur la page du comptable.
- **Nouvel export** : versements aux intervenantes indépendantes du mois (CSV).
- Le « responsable » est désormais défini par un compte admin sans niveau particulier (les comptes planning et comptable sont exclus des alertes et des réglages).
- Routes : `GET /api/admin/compta/pack.zip`, `GET /api/admin/payouts.csv` ; `POST /api/admin/staff` accepte `level: "comptable"`.
- Test : `test/compte-comptable.test.js` (143 tests au total).

## v1.19.1 — Correctif « Déplacer »

- Admin › Réservations : le bouton « 📅 Déplacer » n'ouvrait rien quand le ménage apparaissait aussi dans « À traiter » (le formulaire s'ouvrait dans l'onglet caché). Le formulaire s'ouvre maintenant juste sous la ligne de la réservation cliquée ; un second clic le referme.


## v1.19.2 : pages légales prêtes pour les stores

- **Politique de confidentialité** : remplie avec les informations de `config/entreprise.json` (PROPRIGO SASU, siège, RCS, e-mail). Elle cite les sous-traitants réels (Render, Resend, Stripe, Firebase et Apple pour les notifications), les transferts hors UE et les durées de conservation. Elle n'affiche plus « projet de texte ». C'est la page que Google et Apple vérifient.
- **CGV** : raison sociale, capital, RCS et siège sont remplis automatiquement. La mention du crédit d'impôt n'apparaît qu'une fois le numéro SAP enregistré.
- **Médiateur et assurance** : deux nouveaux champs dans `config/entreprise.json`, `mediateur` et `assurance`. Ils remplissent les CGV, la page Aide et la page Nos intervenantes. Tant qu'ils sont vides, les CGV gardent la mention « projet de texte ».
- **Guide des applis** (`mobile/APPLIS_MOBILES.md`) : mis à jour pour des comptes au nom de PROPRIGO SASU, avec le numéro D-U-N-S.

## v1.20.0 : réservation plus simple (inspirée des meilleures applis du marché)

- **Adresse vérifiée.** Pendant la saisie, l'appli propose les adresses qui existent, tirées de la Base Adresse Nationale (service gratuit de l'IGN, data.geopf.fr). Le client choisit dans la liste, et le code postal se remplit tout seul.
  - Une adresse qui n'existe pas est refusée (« Adresse introuvable »), de même qu'une adresse hors des départements ouverts.
  - Si le client choisit une rue sans numéro, l'appli lui demande d'ajouter le numéro.
  - Un nouveau champ **Complément** (étage, bâtiment, code d'accès) est ajouté à la suite de l'adresse.
  - Les adresses déjà connues (logement enregistré, « réserver le même ménage ») sont acceptées directement.
  - Si le service de l'IGN ne répond pas, l'adresse saisie est acceptée comme avant, pour ne jamais bloquer une réservation.
  - La politique de sécurité du site (CSP) autorise maintenant `https://data.geopf.fr`.
- **Durée en pastilles** (2 h à 8 h, demi-heures comprises, avec 4h30 en plus). Sous la durée choisie, un repère de surface s'affiche, par exemple « Recommandé pour environ 55 à 65 m² ». Il est adapté au grand nettoyage, aux bureaux et au jardinage.
- **Barre de prix en bas de l'écran** aux étapes « Votre ménage » et « Où et quand ». Elle affiche le prix de l'heure, la durée et le total estimé, mis à jour à chaque choix. La remise d'abonnement apparaît avec l'ancien prix barré.
  - La ligne **« après crédit d'impôt »** n'apparaît qu'une fois le numéro SAP enregistré : il est interdit d'annoncer le crédit d'impôt avant la déclaration.

## v1.20.1 : plus de code postal sur l'accueil

- Sur la page d'accueil, il n'y a plus de case « Code postal » : le client choisit son service et appuie sur **Réserver**. Le bas de la page affiche simplement un bouton **Réserver mon ménage**.
- Le client arrive directement aux détails du service choisi (durée, options). La zone est vérifiée à l'étape « Où et quand ? », avec l'adresse proposée par la Base Adresse Nationale : une adresse hors zone est refusée à ce moment-là.
- Le lien « Être prévenu de l'ouverture » (code postal hors zone) n'apparaît plus sur l'accueil.
