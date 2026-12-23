/* ═══ NIVEAUX DES CHAPITRES ═══
   Q(matière, thème, question, bonne réponse, [[mauvaise, retour, piège, grave]], note, [majeure, mineure, conclusion], refs, options) */
const Q=(c,th,q,ok,wr,n,s,a,x)=>({k:'q',c,th,q,ok,wr,n,s,a:a||[],...(x||{})});
const D=(...l)=>({k:'say',l});
const CHAP = [
{n:1,titre:'L’Instruction Pénale',sous:'Qualifier l’acte, relier la faute au dommage, traquer l’auteur.',mat:'P'},
{n:2,titre:'Le Contentieux des Biens',sous:'Posséder n’est pas détenir, et 35 cm suffisent à tout perdre.',mat:'B'},
{n:3,titre:'Le Bouclier des Libertés',sous:'Adaptée, nécessaire, proportionnée. Sinon, tout tombe.',mat:'L'},
{n:4,titre:'La Cour d’Assises',sous:'Les trois matières, un seul jury, aucun droit à l’erreur.',mat:'X'}
];
const NIVEAUX = [
/* ───────── CHAPITRE 1 ───────── */
{id:'1-1',ch:1,n:1,titre:'L’acte et le résultat',fmt:'QCM piégé',diff:'Accessible',steps:[
D(['jug','calme','Monsieur le Procureur, première leçon : avant de punir, on qualifie. Et on qualifie des gestes, pas des pensées.'],['pro','confiant','Le parquet est prêt, Madame la Présidente.']),
Q('P','Élément matériel','Comment démontrer l’élément matériel d’un vol à l’étalage ?','Il a glissé la montre dans sa veste et franchi les caisses',[
['Il savait que la montre ne lui appartenait pas','« Il savait que… » décrit un état d’esprit : c’est l’élément moral. Le jury raye le paragraphe entier.',2,1],
['Il voulait se faire passer pour un client ordinaire','L’intention relève de l’élément moral, pas du geste.',2],
['Le magasin a perdu 900 euros','Tu décris le préjudice, donc une conséquence, au lieu de la soustraction.',3]],
'L’élément matériel est un comportement extérieur, observable par un témoin. Ici : une soustraction de la chose d’autrui.',
['Le vol est la soustraction frauduleuse de la chose d’autrui (art. 311-1).','Il a dissimulé la montre et passé les caisses sans payer : il l’a soustraite.','L’élément matériel du vol est constitué.'],['311-1'],{fam:2}),
Q('P','Commission / omission','Une mère dépose son enfant de deux ans au bord d’une route et repart. Le délaissement (art. 223-3) est une infraction…','de commission, malgré son nom',[
['d’omission, car elle s’abstient de le surveiller','C’est le faux ami classique. Délaisser suppose un acte positif d’abandon.',0],
['d’habitude, car un enfant se garde tous les jours','L’habitude suppose la répétition d’actes non punissables isolément. Un seul abandon suffit ici.',4],
['obstacle, car aucun dommage n’est survenu','Le délaissement n’est pas un simple comportement dangereux puni en amont : c’est l’abandon lui-même.',5]],
'Le mot évoque une abstention, mais le texte exige un acte positif manifestant la volonté d’abandonner définitivement la victime.',
['Le délaissement suppose un acte positif d’abandon d’une personne hors d’état de se protéger (art. 223-3).','La mère a déposé l’enfant puis est partie : elle a accompli un acte.','L’infraction est de commission.'],['223-3']),
Q('P','Durée de l’infraction','Un homme déjà marié célèbre un second mariage en 2015 et vit avec sa seconde épouse jusqu’en 2025. La bigamie est une infraction…','instantanée, dont les effets se prolongent',[
['continue, car la double union dure dix ans','L’acte est la célébration, qui dure un instant. Ce sont ses effets qui durent.',4,1],
['continuée, car il renouvelle son choix chaque jour','La continuée suppose plusieurs infractions identiques. Il n’y a eu qu’une célébration.',4],
['d’habitude, car la vie commune est répétée','La vie commune n’est pas l’acte incriminé.',4]],
'Effets qui durent ≠ acte qui dure. Même solution pour l’affichage illicite. Enjeu : la prescription court dès la célébration.',
['Une infraction est instantanée lorsque son acte s’exécute en un trait de temps.','La bigamie se consomme par la célébration du second mariage.','C’est une infraction instantanée à effets permanents.'],[],{fam:4}),
Q('P','Durée de l’infraction','Laquelle de ces infractions est continue ?','Le recel de tableaux conservés trois ans dans un garage',[
['Dix vols commis chaque lundi dans la même caisse','Dix soustractions distinctes unies par un même dessein : infraction continuée.',4],
['Trois consultations par un faux médecin','Exercice illégal de la médecine : infraction d’habitude.',4],
['Un affichage sauvage resté six mois sur un mur','Coller l’affiche est instantané ; seul l’effet dure.',4]],
'L’infraction continue suppose que l’acte et la volonté coupable se prolongent : séquestration, recel, construction sans permis.',
['L’infraction continue est celle dont l’acte se prolonge par la réitération constante de la volonté coupable.','Le receleur détient la chose, jour après jour, en connaissance de son origine.','Le recel est une infraction continue.'],['321-1'],{fam:4}),
Q('P','Résultat','Un neveu verse un poison mortel dans le thé de sa tante. Elle le boit et survit. L’empoisonnement est…','consommé : c’est une infraction formelle',[
['seulement tenté, puisque la tante a survécu','Tu exiges un résultat que le texte n’exige pas. L’administration suffit.',3,1],
['une infraction obstacle, punie avant tout danger','Le poison a été administré : l’acte tend directement à la mort. L’obstacle intervient bien plus en amont.',5],
['un homicide involontaire, faute de décès voulu','Administrer un poison mortel en connaissance de cause n’a rien d’involontaire.',0]],
'Formelle : la loi punit le procédé, que la mort survienne ou non. L’article 221-5 vise l’emploi ou l’administration de substances de nature à entraîner la mort.',
['L’empoisonnement est l’attentat à la vie par l’administration de substances mortelles (art. 221-5), quel que soit le résultat.','Le poison a été administré et bu.','L’empoisonnement est consommé malgré la survie.'],['221-5'],{fam:5}),
Q('P','Résultat','Conduire en état alcoolique, sans accident ni victime, est une infraction…','obstacle',[
['formelle','La formelle suppose un acte qui tend directement au dommage. Le conducteur ivre ne vise personne.',5],
['matérielle','Aucun résultat dommageable n’est exigé.',3],
['continuée','C’est la durée ou la pluralité que tu décris, pas le résultat.',4]],
'L’infraction obstacle réprime un comportement dangereux pour empêcher un dommage futur : alcool au volant, port d’arme, association de malfaiteurs.',
['L’infraction obstacle incrimine un comportement dangereux indépendamment de tout résultat.','L’alcool au volant est puni sans victime ni accident.','C’est une infraction obstacle.'],[],{fam:5}),
Q('P','Pluralité d’actes','Un dentiste radié soigne un patient, une seule fois. Peut-il être condamné pour exercice illégal d’habitude ?','Non : l’habitude suppose au moins deux actes',[
['Oui : l’acte unique révèle l’intention d’exercer','L’intention ne remplace pas l’acte manquant.',2],
['Oui, mais seulement s’il est en état de récidive','Réitération et récidive supposent des infractions déjà punissables. Ici, l’acte isolé ne l’est pas.',4],
['Oui, car le soin est un acte complexe','La complexité vise des actes différents, comme dans l’escroquerie.',4]],
'Réitération ≠ habitude. Dans l’infraction d’habitude, chaque acte pris seul est impuni ; c’est leur répétition qui constitue l’infraction.',
['L’infraction d’habitude exige la répétition d’un acte non punissable isolément.','Le dentiste n’a accompli qu’un acte.','L’infraction n’est pas constituée.'],[],{fam:4})
]},
{id:'1-2',ch:1,n:2,titre:'La causalité Fauchon',fmt:'QCM et audience',diff:'Pièges de partiel',steps:[
D(['jug','calme','Homicide involontaire. Un mot de travers sur la causalité, et l’affaire s’écroule.'],['def','confiant','Mon client n’a commis qu’une petite imprudence. Une poussière.']),
Q('P','Causalité','Un automobiliste distrait renverse et tue un piéton. Quelle faute faut-il prouver ?','Une faute simple : la causalité est directe',[
['Une faute caractérisée, comme pour toute personne physique','C’est LE piège : la faute qualifiée n’est exigée qu’en causalité indirecte.',6,1],
['Une faute délibérée, car il y a eu mort','La gravité du dommage n’a aucune incidence sur la faute exigée.',6],
['Aucune faute : le décès suffit','Tu confonds le résultat et la faute. L’article 121-3 exige au moins une imprudence.',3]],
'Loi Fauchon : on qualifie d’abord la causalité. Celui qui percute la victime est l’auteur direct ; toute imprudence suffit.',
['L’auteur direct d’un dommage répond de sa faute simple (art. 121-3 al. 3 ; a contrario al. 4).','L’automobiliste a lui-même heurté la victime par inattention.','Une faute simple suffit à le condamner.'],['121-3','221-6'],{fam:6}),
Q('P','Numéros d’articles','Quel texte viser contre cet automobiliste ?','Article 221-6 du Code pénal',[
['Article 226-1 du Code pénal','226-1 protège l’intimité de la vie privée. Ta citation directe est annulée.',7,1],
['Article 222-7 du Code pénal','222-7 suppose des violences volontaires.',7],
['Article 221-1 du Code pénal','221-1 suppose l’intention de tuer.',7]],
'221 : atteintes à la vie. 226 : atteintes à la personnalité. Homicide involontaire : 221-6.',
['L’homicide involontaire est prévu à l’article 221-6.','Le conducteur a causé la mort par imprudence.','La poursuite vise l’article 221-6.'],['221-6'],{fam:7}),
D(['tem','triste','J’avais signalé trois fois au directeur que l’échafaudage n’avait pas de garde-corps. Il m’a répondu : « On verra lundi. » Le vendredi, Rémi est tombé.'],['def','colère','Mon client n’a poussé personne ! Il était dans son bureau !'],['jug','calme','Monsieur le Procureur, la causalité ?']),
Q('P','Causalité','Le directeur n’a pas fait poser le garde-corps. Son lien avec la chute mortelle est…','indirect : il a contribué à créer la situation',[
['direct, car sans lui Rémi serait vivant','Toute cause nécessaire n’est pas directe. Il n’a pas lui-même provoqué la chute.',6],
['inexistant, car il se trouvait dans son bureau','L’article 121-3 al. 4 vise précisément ceux qui n’ont pas pris les mesures permettant d’éviter le dommage.',6],
['direct, car il savait le danger','La conscience du danger sert à qualifier la faute, pas la causalité.',2,1]],
'Auteur indirect : celui qui crée ou contribue à créer la situation, ou n’a pas pris les mesures permettant de l’éviter.',
['Est auteur indirect celui qui n’a pas pris les mesures permettant d’éviter le dommage (art. 121-3 al. 4).','Le directeur a laissé l’échafaudage sans protection.','La causalité est indirecte.'],['121-3'],{fam:6}),
Q('P','Faute qualifiée','Trois alertes écrites ignorées, un risque de chute mortelle : quelle faute retenir contre le directeur ?','Une faute caractérisée : risque grave et connu',[
['Une faute simple de négligence, qui suffit','Elle suffirait en causalité directe. Ici, elle conduit à la relaxe du directeur.',6,1],
['Un dol éventuel, qui équivaut à l’intention','Le droit pénal français n’assimile pas le dol éventuel à l’intention.',0],
['Aucune : seule l’entreprise peut répondre','La responsabilité de la personne morale n’exclut pas celle des personnes physiques.',0]],
'Deux fautes qualifiées : la violation manifestement délibérée d’une obligation particulière de prudence prévue par la loi ou le règlement, ou la faute caractérisée.',
['En causalité indirecte, la personne physique répond d’une faute délibérée ou caractérisée.','Il a ignoré trois alertes sur un risque mortel évident.','Sa faute est caractérisée.'],['121-3'],{fam:6}),
{...Q('P','Personne morale','La société est aussi poursuivie. Son avocat exige la preuve d’une faute caractérisée. Ta riposte ?','L’alinéa 4 ne protège que les personnes physiques',[
['La société a causé directement la mort de Rémi','Inutile et faux : la causalité reste indirecte. Le bon argument est ailleurs.',6],
['Une société n’a pas d’intention, donc pas de faute','Alors tu abandonnes les poursuites : la défense applaudit.',0,1],
['L’article 121-1 suffit à la condamner','Le texte spécial est l’article 121-2.',7]],
'Pour la personne morale, une faute simple de l’organe ou du représentant, agissant pour son compte, suffit même en causalité indirecte.',
['La faute qualifiée de l’article 121-3 al. 4 ne concerne que les personnes physiques.','La poursuite vise une société, par la faute de son directeur agissant pour elle.','Une faute simple suffit à engager la société.'],['121-2','121-3'],{fam:6}),obj:'La causalité est indirecte ! Sans faute caractérisée, la société doit être relaxée !'},
Q('P','Peine','Quelle peine requérir contre le directeur (faute caractérisée) ?','Deux ans d’emprisonnement avec sursis',[
['Quinze ans de réclusion criminelle','C’est la peine de l’article 222-7 : elle suppose des violences volontaires.',7],
['Cinq ans, car la faute caractérisée aggrave la peine','Seule la faute manifestement délibérée porte le maximum à cinq ans.',6],
['Une simple réparation civile','Tu répondrais à une autre question : le tribunal attend une peine.',1]],
'Maximum : 3 ans et 45 000 €. Seule la violation manifestement délibérée porte la peine à 5 ans et 75 000 €.',
['L’homicide involontaire est puni de 3 ans (art. 221-6 al. 1).','La faute est caractérisée, non délibérée.','Deux ans avec sursis respectent le maximum légal.'],['221-6'],{fam:7,peine:1})
]},
{id:'1-3',ch:1,n:3,titre:'Tentative et complicité',fmt:'Audience et syllogisme',diff:'Niveau Master',steps:[
D(['def','confiant','Rien n’a abouti. Pas de sang, pas de butin, pas de crime. Rentrons chez nous.'],['jug','calme','Le Code pénal regarde aussi ceux qui échouent, Maître.']),
Q('P','Tentative','Où commence l’exécution d’un cambriolage ?','Quand il force la serrure de la villa',[
['Quand il achète le pied-de-biche','Acte préparatoire : équivoque et trop éloigné de l’infraction.',0],
['Quand il repère les horaires des occupants','Préparation également, même minutieuse.',0],
['Quand il décide irrévocablement de voler','La résolution criminelle n’est pas un acte. Le droit pénal ne punit pas la pensée.',2,1]],
'Commencement d’exécution : acte tendant directement et immédiatement à la commission de l’infraction, avec l’intention de la commettre.',
['La tentative suppose un commencement d’exécution (art. 121-5).','Forcer la serrure tend directement au vol.','L’exécution a commencé.'],['121-5']),
Q('P','Désistement','Il entend une sirène au loin et s’enfuit sans rien prendre. Son désistement est…','involontaire : une cause extérieure l’a provoqué',[
['volontaire, car personne ne l’a arrêté','La question est de savoir pourquoi il renonce, pas qui l’arrête.',0,1],
['sans intérêt, car le vol n’a pas de résultat','Tu raisonnes sur le résultat alors que la tentative s’en passe.',3],
['un repentir actif qui l’exonère','Le repentir actif intervient après la consommation, et dans les cas prévus par la loi.',0]],
'Le désistement n’efface la tentative que s’il est volontaire ET antérieur à la consommation. Après : repentir actif (art. 132-78), qui joue sur la peine.',
['La tentative est punissable si elle n’a échoué qu’en raison de circonstances indépendantes de la volonté de l’auteur.','La sirène l’a fait fuir.','Le désistement est involontaire ; la tentative est punissable.'],['121-5','132-78']),
Q('P','Tentative','Peut-on être condamné pour tentative d’homicide involontaire ?','Non : on ne tente pas ce qu’on ne veut pas',[
['Oui, si l’imprudence a vraiment failli tuer','Tenter suppose de vouloir le résultat.',0],
['Oui, puisque c’est un délit','La tentative de délit n’est punie que si la loi le prévoit, et jamais pour un délit d’imprudence.',0],
['Oui, avec une faute caractérisée','La faute caractérisée reste non intentionnelle.',6]],
'Crime : tentative toujours punissable. Délit : si la loi le prévoit. Contravention : jamais. Infraction involontaire : impossible.',
['La tentative suppose l’intention de commettre l’infraction.','L’homicide involontaire est non intentionnel.','Sa tentative n’existe pas.'],['121-4','221-6']),
Q('P','Complicité','Un homme promet 500 euros à un ami pour qu’il commette une contravention. Est-il punissable comme complice ?','Oui : l’instigation vaut pour toute infraction',[
['Non : la complicité ne concerne que crimes et délits','C’est vrai pour l’aide ou assistance, pas pour l’instigation.',0],
['Non : il n’a accompli aucun acte matériel','La promesse est un acte de complicité prévu par le texte.',2],
['Oui, mais à titre de coauteur','Il n’a pas accompli l’acte incriminé.',0]],
'Article 121-7 : alinéa 1, aide ou assistance (crime ou délit) ; alinéa 2, provocation ou instructions (« une infraction »).',
['L’instigation par don ou promesse est punissable pour toute infraction (art. 121-7 al. 2).','Il a promis 500 euros pour faire commettre l’infraction.','Il est complice.'],['121-7']),
Q('P','Complicité','Il fournit une arme pour un meurtre que personne ne commence jamais. Est-il complice ?','Non : il manque un fait principal',[
['Oui : la tentative de complicité est punissable','Tentative de complicité : non. Complicité de tentative : oui. L’ordre des mots change tout.',0,1],
['Oui : il savait que l’arme devait tuer','L’élément moral ne remplace pas le fait principal absent.',2],
['Oui : fournir une arme est un meurtre formel','Le meurtre est une infraction matérielle.',5]],
'La complicité emprunte sa criminalité au fait principal. Pas de fait principal, au moins tenté : rien à emprunter.',
['La complicité suppose un fait principal punissable, consommé ou tenté (art. 121-6 et 121-7).','Le meurtre n’a jamais reçu de commencement d’exécution.','La complicité n’est pas punissable.'],['121-6','121-7']),
{k:'syl',c:'P',th:'Infraction impossible',q:'Marc poignarde Hugo dans son lit pour le tuer. Hugo était mort d’une crise cardiaque une heure plus tôt. Marc est-il punissable de tentative de meurtre ?',
maj:['La tentative est punissable dès qu’un commencement d’exécution n’a manqué son effet qu’en raison de circonstances indépendantes de la volonté de l’auteur (art. 121-5), même si l’infraction était impossible.',
 ['Le meurtre est le fait de donner volontairement la mort à autrui ; il est puni de trente ans de réclusion criminelle (art. 222-1).','Mauvais numéro (221-1), et ce n’est pas la règle qui répond à la question.',7],
 ['Toute personne qui frappe un cadavre en ignorant le décès commet un homicide involontaire, puni de trois ans d’emprisonnement et de 45 000 euros d’amende.','Règle inexistante.',0]],
min:['En l’espèce, Marc a porté des coups de couteau à Hugo pour le tuer ; seul le décès antérieur, qu’il ignorait, l’a empêché d’y parvenir.',
 ['En l’espèce, Marc savait parfaitement ce qu’il faisait et voulait la mort d’Hugo depuis longtemps, donc l’élément matériel de la tentative est établi.','Tu justifies l’acte par la connaissance.',2],
 ['En l’espèce, Hugo est mort, donc Marc l’a tué.','Tu confonds le résultat (la mort) avec l’acte de Marc : il n’en est pas la cause.',3]],
con:['Par conséquent, oui : Marc est punissable de tentative de meurtre.',
 ['Par conséquent, l’infraction impossible est une question délicate.','Tu ne réponds pas à la question posée.',1],
 ['Par conséquent, le comportement de Marc est moralement condamnable.','Aucune réponse juridique à la question.',1]],
kw:{maj:[['tentative'],['commencement d.?execution'],['121-5','121-4'],['independant','volonte'],['impossible','perdereau']],min:[['espece'],['couteau','poignard','coup'],['mort','decede','deces','cadavre'],['ignorait','croyait','pensait']],con:[['conclusion','consequent','donc','ainsi'],['punissable','coupable','responsable'],['tentative'],['meurtre']]},
mots:{maj:['commencement d’exécution','circonstances indépendantes de sa volonté','article 121-5','infraction impossible'],min:['En l’espèce','coups de couteau','le décès antérieur','qu’il ignorait'],con:['Par conséquent','est punissable','tentative de meurtre']},
a:['121-4','121-5','221-1'],j:['perdereau'],n:'La jurisprudence Perdereau punit celui qui frappe un mort en le croyant vivant. Le décès antérieur est une circonstance indépendante de sa volonté.'}
]},
/* ───────── CHAPITRE 2 ───────── */
{id:'2-1',ch:2,n:1,titre:'Propriété et trésor',fmt:'QCM piégé',diff:'Accessible',steps:[
D(['jug','calme','Changement de décor. Ici, on ne demande pas « qui a tué ? » mais « à qui est-ce ? ».'],['pro','confiant','C’est parfois plus violent.']),
Q('B','Trésor','Un ouvrier découvre par hasard des pièces anciennes sous le parquet d’un client. Personne ne peut prouver en être propriétaire. Qui les reçoit ?','Moitié l’ouvrier, moitié le propriétaire du fonds',[
['L’ouvrier seul, en tant qu’inventeur','Il ne serait seul bénéficiaire que sur son propre fonds.',0],
['Le propriétaire de la maison, par accession','L’article 716 est une règle spéciale qui écarte l’accession.',0],
['L’État, car le trésor est une chose commune','Une chose commune (air, mer) n’est pas appropriable. Un trésor l’est.',0]],
'Trois conditions : chose cachée ou enfouie, sur laquelle nul ne justifie de sa propriété, découverte par le pur effet du hasard.',
['Le trésor découvert dans le fonds d’autrui se partage par moitié (art. 716).','L’ouvrier l’a découvert par hasard chez son client.','Chacun reçoit la moitié.'],['716']),
Q('B','Trésor','Même découverte, mais les sachets portent le nom du grand-père du vendeur, factures à l’appui. Trésor ?','Non : la propriété est justifiée',[
['Oui : la chose était cachée','Cette condition ne suffit pas.',0],
['Oui : l’inventeur est de bonne foi','Celui qui découvre une chose cachée sait qu’elle n’est pas à lui.',0],
['Non : l’or est une chose consomptible','La consomptibilité est sans rapport avec le trésor.',0]],
'Dès qu’un propriétaire justifie de son droit, la qualification de trésor tombe et la chose lui revient.',
['Le trésor suppose que nul ne puisse justifier de sa propriété (art. 716 al. 2).','Les héritiers la prouvent par les factures et les inscriptions.','Il n’y a pas de trésor.'],['716']),
Q('B','Notion de bien','Quel est le statut de l’animal depuis 2015 ?','Un être sensible soumis au régime des biens',[
['Une personne juridique à part entière','L’article 515-14 ne crée aucune personnalité.',0],
['Un meuble, comme n’importe quel autre','Il échappe à la définition des biens meubles, même s’il en suit le régime sous réserve des lois protectrices.',0],
['Une chose commune, protégée et placée hors du commerce','Un animal domestique s’achète et se vend.',0]],
'Article 515-14 : définition nouvelle, régime maintenu « sous réserve des lois qui les protègent ».',
['Les animaux sont des êtres vivants doués de sensibilité, soumis au régime des biens (art. 515-14).','Le chien est un animal.','Il suit le régime des biens sans être un simple meuble.'],['515-14']),
Q('B','Notion de bien','Un canapé abandonné sur le trottoir, un poisson en pleine mer : dans l’ordre…','res derelictae, puis res nullius',[
['res nullius, puis res derelictae','Inversé : le canapé a eu un maître, le poisson jamais.',0],
['deux choses communes','La mer est commune ; le poisson peut être approprié.',0],
['deux trésors','Ils ne sont ni cachés ni enfouis.',0]],
'Derelictae : choses abandonnées volontairement par leur propriétaire. Nullius : choses qui n’ont pas de maître mais peuvent en avoir un. Communes (art. 714) : usage de tous.',
['La res derelicta est une chose abandonnée ; la res nullius n’a jamais eu de maître.','Le canapé a été abandonné, le poisson est sauvage.','Ce sont respectivement une res derelicta et une res nullius.'],['714']),
Q('B','Limites de la propriété','Un propriétaire dresse des piques inutiles pour crever les ballons de son voisin. Quel fondement ?','L’abus de droit, façon Clément-Bayard',[
['Aucun : l’article 544 rend la propriété absolue','Absolue, sauf usage prohibé et sauf abus.',0],
['L’empiètement de l’article 545','Les piques restent sur son terrain.',0],
['La servitude légale de l’article 637','Aucune charge n’est établie entre les fonds.',0]],
'Deux indices cumulés : absence d’utilité et intention de nuire.',
['L’exercice du droit de propriété dégénère en abus s’il est inutile et guidé par l’intention de nuire.','Les piques n’ont aucune utilité et visent le voisin.','L’abus de droit est constitué.'],['544'],{j:['bayard']}),
Q('B','Patrimoine','Un boulanger, entrepreneur individuel depuis 2023, doit 40 000 euros à son fournisseur de farine. Le créancier peut-il saisir sa maison ?','Non en principe : seul le patrimoine professionnel répond',[
['Oui : tous ses biens répondent de ses dettes','Droit de gage général de l’article 2284, mais la loi du 14 février 2022 y déroge.',0],
['Oui : le patrimoine est indivisible, selon Aubry et Rau','C’est la théorie classique. Elle connaît désormais des exceptions légales.',0],
['Non : une dette professionnelle est imprescriptible','Aucun rapport avec l’assiette du gage.',0]],
'La loi du 14 février 2022 sépare de plein droit patrimoines personnel et professionnel de l’entrepreneur individuel, sauf exceptions (renonciation, fraude…).',
['La loi du 14 février 2022 limite le gage des créanciers professionnels au patrimoine professionnel.','La dette est née de l’activité de boulanger ; la maison est personnelle.','La maison n’est en principe pas saisissable.'],['2284'],{v:1})
]},
{id:'2-2',ch:2,n:2,titre:'Posséder ou détenir',fmt:'QCM et syllogisme',diff:'Pièges de partiel',steps:[
D(['acc','colère','Trente-cinq ans que j’habite ici ! Cette maison est à moi !'],['pro','calme','Vous payez un loyer, Monsieur ?'],['acc','sueur','… Tous les premiers du mois.']),
Q('B','Détention précaire','Ce locataire a-t-il usucapé la maison ?','Non : il détient pour autrui et ne prescrit jamais',[
['Oui : trente-cinq ans dépassent les trente ans requis','Le délai ne compte que si l’on possède. Un locataire détient.',0,1],
['Oui, s’il est de bonne foi','La bonne foi ne transforme pas une détention en possession.',0],
['Non : il lui manque cinq ans','Aucun délai ne suffira tant qu’il est locataire.',0]],
'Le détenteur a le corpus, mais son titre exclut l’animus. Article 2266 : il ne prescrit « jamais par quelque laps de temps que ce soit ».',
['Ceux qui possèdent pour autrui ne prescrivent jamais (art. 2266).','Il verse un loyer, donc reconnaît le droit d’autrui.','Il n’a pas usucapé.'],['2255','2266']),
Q('B','Détention précaire','Le locataire meurt. Son fils continue d’occuper et se croit propriétaire. Peut-il prescrire ?','Non : il hérite de la précarité',[
['Oui : sa bonne foi efface le vice','L’article 2267 vise précisément les héritiers.',0],
['Oui, dix ans après le décès','Dix ans exigent un juste titre et la bonne foi, et surtout une possession.',0],
['Oui : le décès intervertit le titre','L’interversion vient d’un tiers ou d’une contradiction opposée au propriétaire (art. 2268).',0]],
'Seule l’interversion de titre sauve le détenteur ou son héritier : cause venant d’un tiers, ou contradiction ouverte aux droits du propriétaire.',
['Les héritiers du détenteur précaire ne peuvent prescrire (art. 2267).','Le fils succède à un locataire.','Il ne peut pas prescrire, sauf interversion.'],['2267','2268']),
Q('B','Possession utile','Un voisin cultive une bande de terre, mais seulement la nuit et en effaçant ses traces. Sa possession est viciée par…','la clandestinité',[
['la violence','Elle suppose des voies de fait ou des menaces.',0],
['l’équivoque','L’équivoque naît d’un doute sur la qualité de propriétaire, comme entre indivisaires.',0],
['la précarité','La précarité n’est pas un vice : c’est l’absence de possession.',0]],
'Article 2261 : possession continue et non interrompue, paisible, publique, non équivoque et à titre de propriétaire.',
['La possession doit être publique (art. 2261).','Il se cache du propriétaire.','Sa possession est clandestine, donc inutile.'],['2261']),
Q('B','Usucapion mobilière','Un violon volé le 5 mai 2021 est acheté de bonne foi à un particulier. Dernier jour utile pour revendiquer ?','5 mai 2024',[
['5 mai 2026','Cinq ans : c’est la prescription de droit commun, pas celle de l’article 2276.',0],
['5 mai 2031','Dix ans : usucapion immobilière abrégée.',0],
['Aucun : possession vaut titre immédiatement','L’alinéa 2 réserve le cas de la perte et du vol.',0]],
'Trois ans à compter de la perte ou du vol. Point de départ : le vol, pas l’achat.',
['Le propriétaire d’un meuble volé peut le revendiquer pendant trois ans (art. 2276 al. 2).','Le vol date du 5 mai 2021.','La revendication est ouverte jusqu’au 5 mai 2024.'],['2276']),
Q('B','Usucapion mobilière','Et si l’acheteur avait acquis ce violon chez un marchand d’instruments ?','Le propriétaire le récupère en remboursant le prix',[
['L’acheteur conserve définitivement le violon','Dans les trois ans, la revendication reste ouverte.',0],
['Le propriétaire le récupère gratuitement','C’est la règle hors marchand, foire ou marché.',0],
['Le marchand devient propriétaire du violon','Aucun fondement.',0]],
'Article 2277 : la confiance dans le commerce est protégée par le remboursement du prix.',
['Le possesseur d’une chose volée achetée chez un marchand vendant des choses pareilles est remboursé (art. 2277).','Le violon vient d’un marchand d’instruments.','Le propriétaire doit rembourser le prix.'],['2277']),
{k:'syl',c:'B',th:'Usucapion immobilière',q:'En 2012, Inès achète un terrain par acte notarié à un vendeur qu’elle croit propriétaire. Il ne l’était pas. Elle s’y comporte en propriétaire sans interruption. En 2024, le vrai propriétaire revendique. Inès est-elle devenue propriétaire ?',
maj:['L’usucapion d’un immeuble s’acquiert par dix ans au profit de celui qui possède utilement, de bonne foi et en vertu d’un juste titre (art. 2272 al. 2).',
 ['L’usucapion d’un immeuble exige toujours une possession utile de trente ans, quels que soient le titre et la bonne foi du possesseur (art. 2272).','Tu oublies l’usucapion abrégée.',0],
 ['Le meuble volé se revendique pendant trois ans (art. 2276).','Un terrain n’est pas un meuble.',0]],
min:['En l’espèce, Inès possède depuis douze ans, sur la foi d’un acte notarié translatif, en croyant son vendeur propriétaire.',
 ['En l’espèce, Inès possède depuis douze ans, mais elle savait dès l’achat que son vendeur n’était pas le véritable propriétaire.','Contraire aux faits, et cela détruirait la bonne foi.',0],
 ['En l’espèce, Inès est locataire du terrain.','Une détention précaire interdirait toute usucapion.',0]],
con:['Donc oui, Inès est devenue propriétaire du terrain par usucapion.',
 ['Donc la possession est un fait juridique important.','La question portait sur la propriété d’Inès.',1],
 ['Donc le vendeur a commis une faute.','Tu réponds à une autre question.',1]],
kw:{maj:[['usucapion','prescription'],['dix ans','10 ans'],['bonne foi'],['juste titre'],['2272']],min:[['espece'],['douze','12','2012'],['acte','notari','titre'],['croyait','ignorait','bonne foi','croyant']],con:[['donc','consequent','conclusion','ainsi'],['proprietaire','propriete'],['ines','elle'],['usucapion','prescription','oui','devenue']]},
mots:{maj:['usucapion','dix ans','bonne foi','juste titre','article 2272'],min:['En l’espèce','douze ans de possession','acte notarié','croyait son vendeur propriétaire'],con:['Par conséquent','Inès est devenue propriétaire','par usucapion']},
a:['2272','2261'],n:'Dix ans : bonne foi ET juste titre, appréciés au jour de l’acquisition. S’il manque l’un des deux, on retombe à trente ans.'}
]},
{id:'2-3',ch:2,n:3,titre:'Empiètement, indivision, servitudes',fmt:'Audience et QCM',diff:'Niveau Master',steps:[
D(['def','confiant','Trente-cinq centimètres, Madame la Présidente. L’épaisseur d’un coussin. Va-t-on raser une maison pour un coussin ?'],['vic','colère','C’est mon terrain. Pas le vôtre.']),
{...Q('B','Empiètement','La défense plaide le caractère minime. Ta riposte ?','Nul ne peut être contraint de céder sa propriété',[
['L’empiètement est fautif car il savait la limite','La bonne ou mauvaise foi est indifférente en matière d’empiètement.',2],
['Il faut prouver un trouble anormal du voisinage','L’empiètement se suffit à lui-même : aucun trouble à prouver.',0],
['Une indemnité proportionnée suffit','Ce serait une expropriation privée, contraire à l’article 545.',0,1]],
'La démolition sanctionne l’empiètement même minime et de bonne foi. Exception légale étroite : l’isolation thermique par l’extérieur, plafonnée à 35 cm (CCH).',
['Nul ne peut être contraint de céder sa propriété si ce n’est pour utilité publique (art. 545).','La corniche surplombe le fonds voisin de 35 cm.','La démolition de la partie qui empiète doit être ordonnée.'],['544','545'],{v:1}),obj:'Trente-cinq centimètres ! La démolition serait disproportionnée !'},
Q('B','Indivision','Trois frères et sœurs : 1/2, 1/4, 1/4. Qui peut décider un acte d’administration ?','Le titulaire de 1/2 et un autre',[
['Le titulaire de 1/2, seul','La moitié n’atteint pas les deux tiers.',0],
['Les deux titulaires de 1/4 ensemble','Ils sont deux sur trois en têtes, mais seulement 1/2 en droits.',0],
['Tous, obligatoirement','L’unanimité vise les actes de disposition.',0]],
'On compte les droits indivis, pas les personnes. 1/2 + 1/4 = 3/4, supérieur à 2/3.',
['Les actes d’administration se décident à la majorité des deux tiers des droits indivis (art. 815-3).','1/2 + 1/4 = 3/4 des droits.','Ces deux indivisaires peuvent décider seuls.'],['815-3']),
Q('B','Indivision','Peut-on convenir de rester en indivision pendant douze ans, à durée déterminée ?','Non : cinq ans au maximum, renouvelables',[
['Oui : la convention fait la loi des parties','Limite légale impérative.',0],
['Oui, à la majorité des deux tiers','La convention suppose le consentement de tous.',0],
['Non : toute convention d’indivision est nulle','Le Code civil l’organise au contraire (art. 1873-1 et s.).',0]],
'Le principe reste celui de l’article 815 : nul ne peut être contraint à demeurer dans l’indivision.',
['La convention d’indivision à durée déterminée ne peut excéder cinq ans (art. 1873-3).','Les parties prévoient douze ans.','La durée convenue dépasse le maximum légal.'],['815','1873-3']),
Q('B','Servitudes','Un fermier traverse le champ voisin à pied depuis quarante ans, sans titre ni enclave. A-t-il acquis une servitude de passage ?','Non : le passage est discontinu, il exige un titre',[
['Oui : quarante ans dépassent les trente ans requis','Trente ans ne valent que pour les servitudes continues ET apparentes.',0,1],
['Oui, s’il a tracé un chemin visible','Cela la rend apparente, pas continue.',0],
['Non : il aurait fallu dix ans de plus','Aucune durée ne suffira.',0]],
'Continue : s’exerce sans fait actuel de l’homme (vue, canalisation). Discontinue : le passage, le puisage.',
['Seules les servitudes continues et apparentes s’acquièrent par trente ans (art. 690).','Le passage exige le fait de l’homme : il est discontinu.','Aucune servitude n’est acquise.'],['637','690']),
Q('B','Servitudes','Un terrain n’a aucun accès à la voie publique. Son propriétaire peut…','exiger un passage, contre indemnité',[
['exiger un passage gratuit','L’article 682 impose une indemnité proportionnée au dommage.',0],
['acquérir de force la bande nécessaire','Une servitude n’est pas un transfert de propriété.',0],
['passer seulement après trente ans','L’enclave donne un droit immédiat.',0]],
'Enclave : aucune issue ou issue insuffisante sur la voie publique. Trente ans d’usage fixent l’assiette et le mode du passage.',
['Le propriétaire enclavé peut réclamer un passage à charge d’indemnité (art. 682).','Le fonds n’a aucune issue.','Il peut exiger ce passage contre indemnité.'],['682']),
Q('B','Usufruit','La toiture entière d’une maison en usufruit s’effondre de vieillesse. Qui supporte en principe la réfection ?','Le nu-propriétaire, seul',[
['L’usufruitier : il jouit du bien','Il n’est tenu que de l’entretien, sauf si le dommage vient de son défaut d’entretien.',0],
['Chacun pour moitié','C’est le partage du trésor.',0],
['Le voisin, pour trouble anormal','Aucun lien.',0]],
'Article 606 : gros murs, voûtes, rétablissement des poutres et des couvertures entières. Tout le reste est d’entretien.',
['Les grosses réparations incombent au nu-propriétaire (art. 605 et 606).','Il s’agit d’une couverture entière.','Le nu-propriétaire en supporte la charge.'],['606']),
Q('B','Perpétuité','Un étang privé, noyé par la mer pendant 70 ans, s’en détache naturellement. L’ancien propriétaire peut-il le reprendre ?','Oui : la propriété renaît quand l’obstacle disparaît',[
['Non : il a perdu son droit par non-usage','La propriété ne s’éteint pas par le non-usage.',0],
['Non : trente ans de submersion l’ont exproprié','La mer n’a pas l’animus d’un possesseur.',0],
['Oui, mais contre indemnité versée à l’État','Aucune indemnité n’est due pour recouvrer son propre bien.',0]],
'Privé de son bien par la seule force de la nature, le propriétaire y est réintégré lorsque l’obstacle disparaît par la même force.',
['La propriété est perpétuelle : la perte due à la seule nature cesse avec l’obstacle.','La mer s’est retirée naturellement.','Il recouvre sa propriété.'],['544','2227'],{j:['napoleon']})
]},
/* ───────── CHAPITRE 3 ───────── */
{id:'3-1',ch:3,n:1,titre:'La QPC à l’audience',fmt:'QCM et audience',diff:'Accessible',steps:[
D(['def','confiant','Madame la Présidente, avant tout débat au fond, je dépose une question prioritaire de constitutionnalité.'],['jug','calme','Monsieur le Procureur, votre avis ? Et soyez précis sur les conditions.']),
Q('L','QPC','Que peut viser une QPC ?','Une loi contraire aux droits constitutionnels',[
['Un arrêté municipal contraire à la Constitution','Acte administratif : il relève du juge administratif.',0],
['Une loi contraire à la Convention européenne','C’est le contrôle de conventionnalité, exercé par le juge ordinaire.',0],
['Un projet de loi en cours de discussion','La QPC est un contrôle a posteriori.',0]],
'Article 61-1 : « disposition législative » + « droits et libertés que la Constitution garantit » + instance en cours.',
['La QPC vise une disposition législative portant atteinte aux droits et libertés constitutionnels (art. 61-1).','La défense conteste un article de loi appliqué au procès.','La QPC est recevable quant à son objet.'],['61-1']),
Q('L','QPC','Quelles conditions le juge du fond vérifie-t-il pour transmettre ?','Applicable au litige, inédite, sérieuse',[
['Urgence, atteinte grave et manifestement illégale','Conditions du référé-liberté (art. L. 521-2 CJA).',0],
['Adaptée, nécessaire, proportionnée','C’est le contrôle de fond, pas le filtre.',0],
['Intérêt à agir et recours dans les deux mois','Conditions du recours pour excès de pouvoir.',0]],
'« Non déjà déclarée conforme », sauf changement des circonstances. Devant le Conseil d’État et la Cour de cassation : question nouvelle ou sérieuse.',
['La QPC est transmise si la disposition est applicable au litige, inédite et sérieuse.','Il faut examiner ces trois conditions, et elles seules.','Le juge transmet si elles sont réunies.'],['61-1']),
Q('L','Distinction des juges','Qui peut abroger la disposition législative contestée ?','Le Conseil constitutionnel',[
['La Cour de cassation','Elle filtre et renvoie, elle n’abroge pas.',0],
['Le Conseil d’État','Même rôle de filtre dans l’ordre administratif.',0],
['La Cour EDH','Elle constate une violation de la Convention, sans abroger la loi.',0]],
'Contrôle a priori (art. 61) : la loi ne peut être promulguée. Contrôle a posteriori (art. 61-1) : elle est abrogée (art. 62), éventuellement avec effet différé.',
['Une disposition déclarée inconstitutionnelle sur QPC est abrogée (art. 62).','Seul le Conseil constitutionnel prononce cette déclaration.','C’est lui qui peut l’abroger.'],['61','61-1','62']),
Q('L','QPC','Les décisions en « DC » et en « QPC » se distinguent par…','le moment : avant ou après la promulgation',[
['le juge : Conseil d’État ou Conseil constitutionnel','C’est le même Conseil constitutionnel.',0],
['la matière : pénale ou administrative','Toutes les matières sont concernées.',0],
['l’autorité : seule la DC s’impose à tous','Les deux s’imposent aux pouvoirs publics et aux juridictions.',0]],
'Exemples : 2024-866 DC (a priori, loi SREN), 2025-1172 QPC (a posteriori, rétention).',
['Le contrôle DC précède la promulgation (art. 61) ; la QPC la suit (art. 61-1).','La décision porte la mention QPC.','La loi était déjà en vigueur.'],['61','61-1'],{j:['sren','reten']}),
D(['acc','triste','On nous a donné vingt-quatre heures pour partir avec nos caravanes. Vingt-quatre heures.'],['def','colère','Discrimination manifeste ! La loi vise une communauté !']),
{...Q('L','Gens du voyage','Que répondre sur l’évacuation forcée ? (2010-13 QPC)','Le critère est objectif : l’habitat mobile, pas l’origine',[
['Le législateur peut discriminer pour l’ordre public','Faux et désastreux : le Conseil a au contraire relevé l’absence de discrimination.',0,1],
['Le Conseil a censuré cette procédure en 2010','Il l’a déclarée conforme.',0],
['L’article 66 interdit toute évacuation','L’évacuation n’est pas une détention. Le Conseil raisonne sur la liberté d’aller et venir.',0]],
'Conformité : différence de situation objective, atteinte à la salubrité, la sécurité ou la tranquillité publiques exigée, mise en demeure et recours.',
['Le législateur concilie ordre public et liberté d’aller et venir, sans discrimination fondée sur l’origine.','La loi se fonde sur l’habitat en résidence mobile et exige une atteinte à l’ordre public.','La procédure est conforme à la Constitution.'],['61-1'],{j:['q13']}),obj:'Cette loi vise une origine ethnique ! Elle viole l’égalité !'},
Q('L','QPC','La QPC est transmise. Que fait le tribunal en principe ?','Il sursoit en principe à statuer',[
['Il relaxe immédiatement le prévenu','La transmission ne préjuge pas de l’inconstitutionnalité.',0],
['Il écarte lui-même la loi','Il n’en a pas le pouvoir au regard de la Constitution.',0,1],
['Il condamne, puis attend la décision','Le sursis est justement là pour éviter cela.',0]],
'Exceptions notables : personne privée de liberté à raison de l’instance, ou délai imposé au juge.',
['La transmission d’une QPC emporte en principe sursis à statuer.','Le tribunal vient de transmettre.','Il doit surseoir.'],['61-1'])
]},
{id:'3-2',ch:3,n:2,titre:'Le triple test',fmt:'QCM et syllogisme',diff:'Pièges de partiel',steps:[
D(['jug','calme','Trois mots, Monsieur le Procureur. Les étudiants en citent toujours deux.'],['pro','confiant','Adaptée. Nécessaire. Proportionnée.']),
Q('L','Triple test','Une mesure moins contraignante aurait suffi. Quel critère échoue ?','La nécessité',[
['L’adaptation','La mesure adaptée est celle qui permet d’atteindre le but.',0],
['La proportionnalité au sens strict','Elle compare gravité de l’atteinte et bénéfice.',0],
['La légalité externe','C’est la compétence, la forme et la procédure.',0]],
'Adaptée : elle atteint le but. Nécessaire : pas d’alternative moins attentatoire. Proportionnée : l’atteinte n’excède pas le bénéfice.',
['Une mesure est nécessaire si aucune mesure moins attentatoire n’est suffisante.','Une alternative plus douce existait.','La mesure n’était pas nécessaire.'],[]),
Q('L','Benjamin','1933 : le maire de Nevers interdit une conférence par crainte de troubles. Pourquoi l’annulation ?','La police pouvait maintenir l’ordre sans interdire',[
['Le maire est incompétent en matière de police','Il est l’autorité de police municipale.',0],
['Aucun risque de trouble n’existait','Le risque existait, mais n’atteignait pas un degré de gravité justifiant l’interdiction.',0],
['La liberté de réunion est absolue','Elle se concilie avec l’ordre public.',0]],
'La liberté est la règle, la restriction de police l’exception. Le juge exerce un contrôle entier.',
['Une interdiction de police n’est légale que si l’ordre ne peut être maintenu autrement.','Le maire disposait de forces de police suffisantes.','L’interdiction est illégale.'],[],{j:['benjamin']}),
Q('L','Intensité du contrôle','Contrôle restreint : que censure le juge ?','L’erreur manifeste d’appréciation',[
['Toute disproportion, même légère','C’est le contrôle entier.',0],
['Rien : la mesure lui échappe','Restreint ne veut pas dire inexistant.',0],
['Uniquement l’incompétence','Le contrôle restreint va plus loin.',0]],
'Pour les mesures de police qui restreignent les libertés, le contrôle est entier depuis Benjamin.',
['Le contrôle restreint se limite à l’erreur manifeste.','Le juge laisse une marge à l’administration.','Seule une disproportion évidente est sanctionnée.'],[],{j:['benjamin']}),
Q('L','Dignité','Un maire interdit un « lancer de nain » dont le participant est volontaire et payé. Légal ?','Oui : la dignité relève de l’ordre public',[
['Non : le consentement supprime l’atteinte','Nul ne dispose de la dignité humaine, même la sienne.',0],
['Non : il faut des circonstances locales','Elles ne sont pas exigées lorsque la dignité est en cause.',0],
['Oui, au nom de la moralité publique','Le Conseil d’État a choisi la dignité, pas la moralité.',0]],
'Ordre public : sécurité, tranquillité, salubrité, et dignité de la personne humaine.',
['La dignité est une composante de l’ordre public.','L’attraction utilise une personne handicapée comme projectile.','L’interdiction est légale.'],[],{j:['morsang']}),
{...Q('L','Loi SREN','Un prévenu est poursuivi pour « outrage en ligne ». Le parquet peut-il s’appuyer sur la loi SREN ?','Non : ce délit a été censuré',[
['Oui : la loi a été validée en 2024','Validée pour le blocage de sites, censurée sur ce délit.',0,1],
['Oui, avec le consentement de la victime','Aucune incidence sur la légalité du délit.',0],
['Non : seule la Cour EDH peut le dire','C’est le Conseil constitutionnel qui a statué.',0]],
'2024-866 DC : atteinte à la liberté d’expression non nécessaire, non adaptée et non proportionnée, alors que d’autres infractions existent.',
['Nul ne peut être puni sans texte en vigueur (art. 111-3).','L’outrage en ligne a été censuré par la décision 2024-866 DC.','La poursuite est privée de base légale.'],['111-3','DDHC 11'],{j:['sren']}),obj:'Mon client est poursuivi pour un délit qui n’existe pas !'},
{k:'syl',c:'L',th:'Triple test',q:'Un préfet interdit toute manifestation dans tout le département pendant trois mois après un seul incident. L’interdiction est-elle légale ?',
maj:['Une mesure de police restreignant une liberté doit être adaptée, nécessaire et proportionnée au maintien de l’ordre public.',
 ['Une mesure de police est légale dès lors que le préfet est compétent et qu’il poursuit un but d’ordre public.','La compétence ne suffit pas : c’est le contrôle entier de Benjamin.',0],
 ['Une loi doit être conforme à la Constitution (art. 61-1).','Un arrêté préfectoral n’est pas une loi : pas de QPC.',0]],
min:['En l’espèce, l’interdiction est générale et absolue, vise tout le département pendant trois mois, alors qu’un encadrement ponctuel suffisait.',
 ['En l’espèce, le préfet savait que sa mesure était excessive et l’a tout de même signée, pour satisfaire les riverains exaspérés par l’incident.','L’état d’esprit du préfet est indifférent.',2],
 ['En l’espèce, un incident a eu lieu.','C’est un fait utile, mais il ne confronte pas la mesure aux trois critères.',0]],
con:['Par conséquent, non : l’interdiction est illégale, faute de nécessité et de proportionnalité.',
 ['Par conséquent, il faut concilier ordre public et libertés.','Généralité : la question appelait oui ou non.',1],
 ['Par conséquent, le préfet encourt trois ans de prison.','Hors sujet.',1]],
kw:{maj:[['adapte'],['necessaire'],['proportion'],['ordre public'],['liberte']],min:[['espece'],['general','absolu','tout le departement'],['trois mois','3 mois','duree'],['suffi','moins','ponctuel','encadr','alternative']],con:[['donc','consequent','conclusion','ainsi'],['illegal','pas legal','annul'],['interdiction','mesure','arrete'],['disproportion','proportion','necess']]},
mots:{maj:['adaptée','nécessaire','proportionnée','maintien de l’ordre public','liberté de manifester'],min:['En l’espèce','générale et absolue','pendant trois mois','un encadrement ponctuel suffisait'],con:['Par conséquent','l’interdiction est illégale','disproportionnée']},
a:['L. 521-2'],j:['benjamin'],n:'Une interdiction générale et absolue est presque toujours le signe d’une mesure non nécessaire. Déroule les trois critères, puis réponds.'}
]},
{id:'3-3',ch:3,n:3,titre:'Police ou juge judiciaire',fmt:'Audience et QCM',diff:'Niveau Master',steps:[
D(['tem','triste','C’est la quatrième fois qu’ils m’enferment. Toujours pour la même décision. On me libère, on me reprend.'],['jug','calme','Quel juge, Monsieur le Procureur ? Et quel texte ?']),
Q('L','Article 66','Qui est, selon la Constitution, gardien de la liberté individuelle ?','L’autorité judiciaire',[
['Le Conseil constitutionnel','Il contrôle la loi, pas chaque détention.',0],
['Le Conseil d’État','Juge administratif : il connaît des mesures de police restrictives de liberté.',0],
['Le Défenseur des droits','Il n’est pas un juge.',0]],
'Liberté individuelle, au sens strict : ne pas être arbitrairement détenu. Le reste (aller et venir, manifester) relève en principe du juge administratif pour les mesures de police.',
['L’autorité judiciaire est gardienne de la liberté individuelle (art. 66).','La rétention prive l’étranger de liberté.','Le juge judiciaire contrôle sa prolongation.'],['66']),
Q('L','Rétention','Pourquoi la réitération sans limite des placements viole-t-elle l’article 66 ? (2025-1172 QPC)','La loi ne fixait ni nombre maximal ni durée cumulée',[
['Toute rétention d’étranger est interdite','Elle est admise si elle est encadrée et nécessaire.',0],
['Seul un juge peut ordonner le placement initial','Le placement initial est administratif, puis contrôlé par le juge.',0],
['Les étrangers ont un droit absolu au séjour','Le Conseil rappelle au contraire que non.',0,1]],
'Le législateur doit prévoir des garanties suffisantes : la rigueur ne doit pas être non nécessaire. Abrogation reportée au 1er novembre 2026.',
['Les atteintes à la liberté individuelle doivent être nécessaires, adaptées et proportionnées (art. 66).','La loi permettait des placements successifs sans limite.','Elle est contraire à l’article 66.'],['66','61-1'],{j:['reten']}),
Q('L','Référé-liberté','Un préfet interdit illégalement une manifestation prévue dans trois jours. Le recours utile ?','Le référé-liberté : décision en 48 heures',[
['La QPC : décision en 48 heures','Elle vise une loi, et prend des mois.',0],
['Le recours pour excès de pouvoir classique','Bon juge, mais bien trop lent.',0],
['La plainte devant le juge d’instruction','Aucune infraction n’est en cause.',0]],
'Trois conditions : urgence, liberté fondamentale, atteinte grave et manifestement illégale par une personne publique.',
['Le juge des référés statue en 48 heures en cas d’atteinte grave et manifestement illégale à une liberté fondamentale (art. L. 521-2 CJA).','La manifestation a lieu dans trois jours.','Le référé-liberté est le recours adapté.'],['L. 521-2']),
Q('L','Cour EDH','Un pamphlet choque l’opinion. Est-il protégé par la Convention européenne ?','Oui : même les idées qui heurtent ou choquent le sont',[
['Non : l’article 10 ne protège que l’information utile','Contraire à Handyside.',0],
['Oui, sans aucune limite possible','Les ingérences prévues par la loi et nécessaires sont admises.',0],
['Non : la morale relève des seuls États','Ils ont une marge d’appréciation, sous contrôle européen.',0]],
'Ingérence admise si elle est prévue par la loi, poursuit un but légitime et est nécessaire dans une société démocratique.',
['La liberté d’expression couvre les idées qui heurtent, choquent ou inquiètent.','Le pamphlet choque sans autre abus.','Il est en principe protégé.'],['CEDH 10'],{j:['handyside']}),
Q('L','Charte de l’environnement','Pourquoi la dérogation sur les néonicotinoïdes tombe-t-elle en 2025 ?','Elle n’était pas suffisamment encadrée',[
['Toute dérogation environnementale est interdite','Le Conseil en avait admis une, encadrée, pour la betterave.',0,1],
['La Charte n’a qu’une valeur symbolique','Elle a valeur constitutionnelle.',0],
['Le Conseil a interdit tous les pesticides','Il a censuré une disposition, faute d’encadrement.',0]],
'2025-891 DC : toutes filières, pas de durée déterminée, tous usages y compris la pulvérisation. Article 1er de la Charte.',
['Le législateur ne peut priver de garanties légales le droit à un environnement sain (Charte, art. 1er).','La dérogation n’était pas encadrée.','Elle est contraire à la Constitution.'],['Charte 1er','61'],{j:['duplomb']}),
{...Q('L','Distinction des juges','La défense demande au tribunal correctionnel d’abroger la loi pour violation de la Convention EDH. Ta riposte ?','Le juge peut l’écarter au litige, jamais l’abroger',[
['Seul le Conseil constitutionnel contrôle la Convention','Il se refuse à ce contrôle : c’est l’office du juge ordinaire.',0],
['Le tribunal doit saisir la Cour EDH','Elle est saisie après épuisement des voies de recours internes.',0],
['La Convention ne lie pas le juge pénal','Elle a une autorité supérieure à la loi.',0,1]],
'Conventionnalité : loi écartée dans l’affaire. Constitutionnalité : loi abrogée erga omnes.',
['Le juge ordinaire écarte la loi contraire à un traité, sans l’abroger.','Le tribunal est un juge ordinaire.','Il peut seulement écarter la loi dans ce litige.'],['61-1','CEDH 10']),obj:'Au nom de la Convention européenne, abrogez cette loi !'}
]},
/* ───────── CHAPITRE 4 ───────── */
{id:'4-1',ch:4,n:1,titre:'La session s’ouvre',fmt:'QCM transversal',diff:'Accessible, en apparence',steps:[
D(['jug','calme','La cour ! Trois matières, une audience. Le jury ne vous fera aucun cadeau.'],['def','confiant','Nous non plus.']),
Q('P','Numéros d’articles','L’accusé a tué volontairement. L’acte d’accusation vise…','l’article 221-1',[
['l’article 222-1','Il réprime les tortures et actes de barbarie. Tout l’acte est à refaire.',7,1],
['l’article 222-7','Violences mortelles sans intention de tuer.',7],
['l’article 221-6','Homicide involontaire.',7]],
'221-1 : meurtre. L’inversion avec 222-1 est la faute de frappe la plus chère du partiel.',
['Le meurtre est prévu à l’article 221-1.','L’accusé a donné volontairement la mort.','L’article 221-1 s’applique.'],['221-1'],{fam:7}),
Q('B','Possession','Il conservait chez lui le tableau prêté par la victime depuis vingt ans. Peut-il opposer l’article 2276 à la famille ?','Non : il est détenteur précaire',[
['Oui : possession vaut titre','Encore faut-il posséder à titre de propriétaire.',0],
['Oui : trois ans sont écoulés','Le délai de trois ans vise la perte et le vol.',0],
['Non : un tableau est un immeuble','C’est un meuble corporel.',0]],
'Le prêt oblige à restituer : pas d’animus. L’article 2276 al. 1 suppose une vraie possession.',
['L’article 2276 suppose une possession à titre de propriétaire.','Le tableau lui avait été prêté.','Il doit le restituer.'],['2276','2266']),
Q('L','Distinction des juges','Il a été retenu 30 heures par la police sans aucun cadre légal. Quel principe est violé ?','La liberté individuelle, article 66',[
['La liberté de réunion','Sans rapport avec une privation de liberté.',0],
['La dignité, façon Morsang-sur-Orge','La détention arbitraire a son propre fondement.',0],
['Le droit de propriété','Sans rapport.',0]],
'Le contrôle revient à l’autorité judiciaire. L’exception de nullité doit être soulevée avant toute défense au fond.',
['Nul ne peut être arbitrairement détenu (art. 66).','Il a été retenu hors de tout cadre légal.','La mesure viole l’article 66.'],['66']),
Q('P','Erreur','Il voulait tuer Paul et a tué son jumeau par erreur. Meurtre ?','Oui : l’erreur sur la personne est indifférente',[
['Non : homicide involontaire, il ne visait pas lui','Il voulait tuer un être humain et l’a fait.',0,1],
['Non : tentative sur Paul seulement','Le résultat mortel est bien voulu.',3],
['Non : erreur de droit invincible','Il s’agit d’une erreur de fait sur l’identité.',0]],
'L’intention porte sur la mort d’autrui, pas sur l’identité de la victime.',
['Le meurtre suppose la volonté de tuer autrui (art. 221-1).','Il a volontairement tué un homme en se trompant d’identité.','Le meurtre est constitué.'],['221-1','122-3']),
Q('P','Imputabilité','La défense : « Il a tué par amour, donc sans intention. » Réponse ?','Le mobile est indifférent à l’intention',[
['L’amour abolit le discernement (art. 122-1)','L’article 122-1 exige un trouble psychique ou neuropsychique.',0],
['L’amour est une contrainte irrésistible (art. 122-2)','Jamais admis pour les passions.',0],
['L’intention disparaît, la faute demeure','L’intention est entière.',2]],
'Intention : volonté de l’acte et du résultat. Mobile : raison personnelle. Imputabilité : aptitude à vouloir et comprendre.',
['L’intention est la volonté de commettre l’acte interdit, quel que soit le mobile (art. 121-3).','Il a voulu tuer, par amour.','L’intention est caractérisée.'],['121-3','122-1','122-2']),
Q('P','Pluralité d’actes','Une même aide à domicile vide le compte d’une vieille dame par 40 retraits, selon un plan unique. Infraction…','continuée',[
['continue','L’acte ne dure pas : il se répète.',4],
['d’habitude','Chaque retrait frauduleux est déjà punissable seul.',4],
['complexe','La complexité vise des actes différents, comme la manœuvre puis la remise dans l’escroquerie.',4]],
'Pluralité d’actes identiques, unité de dessein : la prescription court à compter du dernier.',
['L’infraction continuée réunit plusieurs actes délictueux identiques sous un dessein unique.','Les 40 retraits procèdent d’un même plan.','L’infraction est continuée.'],[],{fam:4})
]},
{id:'4-2',ch:4,n:2,titre:'La nuit du château',fmt:'Audience et syllogisme',diff:'Jury impitoyable',steps:[
D(['gre','calme','Affaire de la succession Montreval. Un châtelain mort, un héritier pressé, un jardinier qui filmait.'],['acc','confiant','Mon oncle est tombé tout seul. J’étais son héritier préféré, pourquoi l’aurais-je poussé ?'],['tem','peur','Je l’ai vu. Il a poussé Monsieur des deux mains, en haut du grand escalier. Puis il a hurlé : « Je voulais juste te faire peur ! »']),
Q('P','Homicides','Poussée volontaire, mort non voulue. Qualification ?','Violences mortelles sans intention de tuer',[
['Meurtre','La volonté de tuer n’est pas démontrée par les éléments du dossier.',3],
['Homicide involontaire','L’acte de violence est volontaire : seul le résultat ne l’est pas.',3,1],
['Délaissement de personne vulnérable','Aucun abandon ici.',0]],
'Intention de l’acte : oui. Intention du résultat : non. C’est l’article 222-7, 15 ans de réclusion.',
['Les violences volontaires ayant entraîné la mort sans intention de la donner relèvent de l’article 222-7.','Il a poussé volontairement, sans vouloir la mort.','L’article 222-7 s’applique.'],['222-7','221-1','221-6'],{fam:3}),
D(['def','colère','Et la vidéo du jardinier ? Filmée depuis le parc de mon client ! Elle doit disparaître !'],['jug','calme','Le parc appartenait à l’oncle ce soir-là, Maître.'],['def','choqué','…']),
Q('B','Image des biens','La défense invoque un droit exclusif de l’héritier sur l’image du château. Réponse ?','Aucun droit exclusif : il faut un trouble anormal',[
['L’image fait partie du fructus','L’assemblée plénière a abandonné cette idée en 2004.',0],
['Le château est une chose commune','Il est approprié.',0],
['Le propriétaire doit prouver une faute pénale','Le critère est le trouble anormal.',0]],
'Le propriétaire ne dispose pas d’un droit exclusif sur l’image de sa chose ; il peut s’opposer à son utilisation si elle lui cause un trouble anormal.',
['Le propriétaire n’a pas de droit exclusif sur l’image de son bien, sauf trouble anormal.','La vidéo sert à établir un crime.','L’argument est rejeté.'],['544'],{j:['image']}),
Q('B','Indivision','Le château est désormais indivis : l’accusé 1/3, ses deux cousines 1/3 chacune. Elles veulent confier à un notaire un mandat général d’administration. Possible sans lui ?','Oui : 2/3 des droits suffisent',[
['Non : l’unanimité est requise','Elle vise les actes de disposition.',0],
['Non : il faut dépasser les deux tiers','Le texte exige « au moins » deux tiers.',0],
['Oui : deux têtes contre une','Bon résultat, mauvais critère. On compte les droits.',0]],
'1/3 + 1/3 = 2/3, le seuil exact.',
['Les titulaires d’au moins deux tiers des droits indivis peuvent donner un mandat général d’administration (art. 815-3).','Les cousines réunissent 2/3.','Elles peuvent agir sans l’accusé.'],['815-3']),
{...Q('L','QPC','Coup de théâtre : la défense attaque par QPC l’arrêté préfectoral de scellés. Ta riposte ?','Un arrêté n’est pas une disposition législative',[
['L’arrêté a déjà été déclaré conforme par le Conseil','Le Conseil ne contrôle pas les arrêtés par QPC.',0],
['Seul le ministère public peut poser une QPC','Toute partie au procès le peut.',0],
['La question manque d’urgence','L’urgence n’est pas une condition de la QPC.',0]],
'Acte administratif : exception d’illégalité ou recours devant le juge administratif, pas QPC. Au surplus, une QPC ne peut pas être soulevée devant la cour d’assises elle-même.',
['La QPC ne vise que les dispositions législatives (art. 61-1).','La défense conteste un arrêté préfectoral.','La QPC est irrecevable.'],['61-1']),obj:'Je soulève l’inconstitutionnalité de l’arrêté préfectoral !'},
{k:'syl',c:'P',th:'Homicides',q:'L’accusé a volontairement poussé son oncle dans l’escalier « pour lui faire peur » ; l’oncle est mort. Quelle qualification pénale faut-il retenir ?',
maj:['Les violences volontaires ayant entraîné la mort sans intention de la donner sont punies de quinze ans de réclusion criminelle (art. 222-7).',
 ['Le fait de causer la mort d’autrui par imprudence, sans intention, est puni de trois ans d’emprisonnement (art. 226-1).','Double erreur : qualification et numéro.',7],
 ['Le meurtre est le fait de donner volontairement la mort (art. 222-1).','221-1, et la volonté de tuer manque.',7]],
min:['En l’espèce, il a poussé la victime des deux mains, geste volontaire qui a causé sa chute mortelle, sans que la volonté de tuer soit établie.',
 ['En l’espèce, il savait que le grand escalier était dangereux pour un homme âgé, et cette connaissance suffit à prouver l’acte de violence.','L’acte est la poussée, pas la connaissance.',2],
 ['En l’espèce, l’oncle est mort, ce qui constitue l’acte.','La mort est le résultat.',3]],
con:['Il faut donc retenir les violences volontaires ayant entraîné la mort sans intention de la donner.',
 ['Il faut donc sanctionner sévèrement l’accusé.','La question demandait une qualification.',1],
 ['La famille doit donc être indemnisée.','Exact peut-être, mais hors question.',1]],
kw:{maj:[['violence'],['mort'],['sans intention','sans l.?intention'],['222-7'],['quinze','15','reclusion']],min:[['espece'],['pousse'],['volontaire'],['chute','escalier','mort'],['peur','sans vouloir','intention']],con:[['donc','consequent','conclusion','ainsi'],['violence'],['mort'],['sans intention','sans l.?intention']]},
mots:{maj:['violences volontaires','ayant entraîné la mort','sans intention de la donner','article 222-7'],min:['En l’espèce','il a volontairement poussé la victime','chute mortelle','sans vouloir la tuer'],con:['Il faut donc retenir','violences ayant entraîné la mort sans intention de la donner']},
a:['222-7'],n:'Trois homicides, deux questions. L’acte est-il volontaire ? Le résultat est-il voulu ? Oui-oui : 221-1. Oui-non : 222-7. Non-non : 221-6.'},
Q('P','Peine','Peine à requérir ?','Douze ans de réclusion criminelle',[
['Trente ans de réclusion criminelle','C’est le maximum du meurtre.',7],
['Trois ans d’emprisonnement','C’est le maximum de l’homicide involontaire.',7],
['Quinze ans avec sursis total','Le sursis ne s’applique pas à une peine de cette durée.',0]],
'Maximum de l’article 222-7 : quinze ans de réclusion criminelle.',
['L’article 222-7 prévoit jusqu’à quinze ans.','Les faits relèvent de ce texte.','Douze ans respectent le maximum.'],['222-7'],{fam:7,peine:1})
]}
];
