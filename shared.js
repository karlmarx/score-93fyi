/* Shared by /, /quiz/, /stacking/ and /right/: strings, language switching, the scoring rules and the court drawing. */
window.PB = (function(){
"use strict";

/* Original strings, one line per language. */
var T = {
en:{title:"Odd or even: where to stand in pickleball doubles",h1:"Your score tells you where to stand.",lede:"Even score: the player who started on the right is on the right. Odd: they're on the left.",check:"Check a score",q1:"Where's the player who started on the right?",right:"On the right",left:"On the left",q2:"Their team's score?",pick:"Pick a side.",ok:"Checks out",bad:"Doesn't match",must:"Has to be {need}. Try {opts}.",even:"even",odd:"odd",or:"or",see:"See it happen",callLabel:"Score call",youServe:"You serve",theyServe:"They serve",server:"server",yourRight:"your right",theirRight:"their right",aStart:"A started here",cStart:"C started here",winUs:"You win the rally",winThem:"They win the rally",watch:"Watch a game",pause:"Pause",reset:"Start over",init:"Tap who wins. Watch A.",mUs:"Your point. A and B swap.",mThem:"Their point. C and D swap.",mS1:"Server 1 lost. Partner serves. Nobody moves.",mOut:"Side out. Nobody moves.",mOver:"Game over. Tap for a new game.",mNew:"New game. You serve first, 0-0-2.",you:"You",them:"Them",isRight:"{p} is on the right",isLeft:"{p} is on the left",why:"Why",whyP:"You only swap when your team wins a point on its own serve. One point, one swap. Odd points, off your starting side.",whyNote:"The receiving team never moves.",pocket:"The pocket version",pk1:"Even: starter on the right.",pk2:"Odd: starter on the left.",pk3:"Each team, its own score.",EVEN:"EVEN",ODD:"ODD",mathT:"The proof (for nerds)",mathB:"<p>Let <i>s</i> be your team's score and <i>k</i> the number of times your team has swapped sides.</p><ol><li>Your team only scores on its own serve, and each of those points triggers exactly one swap. Nothing else triggers a swap. So <i>s</i> = <i>k</i>.</li><li>A swap σ is its own inverse: σ² = id. After <i>k</i> swaps you're at σ<sup>k</sup>(start).</li><li>So you're on your starting side ⇔ <i>k</i> ≡ 0 (mod 2) ⇔ <i>s</i> ≡ 0 (mod 2). ∎</li></ol><p><b>Corollary:</b> if position and score parity disagree, the score has been miscounted somewhere.</p><p class='muted'>The opponents' score and the server number (1 or 2) don't affect this. It holds for games to 11, 15 and 21, however long they run.</p>",simpleT:"The simple version",simpleB:"<p>You score, you switch. That's the only time you move. 🏃</p><p>Score is 1? You moved once. You're on the other side.<br>Score is 2? You moved twice. You're back home.<br>Score is 3? Once, twice, three times. Other side again.</p><p><b>Odd = other side. Even = home.</b></p><p class='muted'>A trick: hold up a finger every time you switch. The number of fingers is your score.</p>"},
es:{title:"Par o impar: dónde pararse en dobles de pickleball",h1:"Su puntaje les dice dónde pararse.",lede:"Puntaje par: quien empezó a la derecha está a la derecha. Impar: a la izquierda.",check:"Revisar un puntaje",q1:"¿Dónde está quien empezó a la derecha?",right:"A la derecha",left:"A la izquierda",q2:"¿Y el puntaje de ese equipo?",pick:"Elige un lado.",ok:"Correcto",bad:"No coincide",must:"Tiene que ser {need}. Prueba {opts}.",even:"par",odd:"impar",or:"o",see:"Míralo en acción",callLabel:"Anuncio del puntaje",youServe:"Sacan ustedes",theyServe:"Sacan ellos",server:"sacador",yourRight:"la derecha de ustedes",theirRight:"la derecha de ellos",aStart:"A empezó aquí",cStart:"C empezó aquí",winUs:"Ustedes ganan la jugada",winThem:"Ellos ganan la jugada",watch:"Ver un partido",pause:"Pausa",reset:"Empezar de nuevo",init:"Toca quién gana. Fíjate en A.",mUs:"Punto de ustedes. A y B cambian de lado.",mThem:"Punto de ellos. C y D cambian de lado.",mS1:"El sacador 1 perdió. Saca su compañero. Nadie se mueve.",mOut:"Cambio de saque. Nadie se mueve.",mOver:"Fin del partido. Toca para jugar otro.",mNew:"Partido nuevo. Sacan ustedes primero, 0-0-2.",you:"Ustedes",them:"Ellos",isRight:"{p} está a la derecha",isLeft:"{p} está a la izquierda",why:"Por qué",whyP:"Solo cambian de lado cuando su equipo gana un punto con su propio saque. Un punto, un cambio. Puntaje impar: fuera de su lado inicial.",whyNote:"El equipo que recibe nunca se mueve.",pocket:"Versión de bolsillo",pk1:"Par: quien empezó, a la derecha.",pk2:"Impar: a la izquierda.",pk3:"Cada equipo, su propio puntaje.",EVEN:"PAR",ODD:"IMPAR",mathT:"La demostración (para nerds)",mathB:"<p>Sea <i>s</i> el puntaje de su equipo y <i>k</i> el número de veces que su equipo ha cambiado de lado.</p><ol><li>Su equipo solo anota con su propio saque, y cada uno de esos puntos provoca exactamente un cambio. Nada más provoca un cambio. Entonces <i>s</i> = <i>k</i>.</li><li>Un cambio σ es su propio inverso: σ² = id. Después de <i>k</i> cambios están en σ<sup>k</sup>(inicio).</li><li>Entonces están en su lado inicial ⇔ <i>k</i> ≡ 0 (mod 2) ⇔ <i>s</i> ≡ 0 (mod 2). ∎</li></ol><p><b>Corolario:</b> si la posición y la paridad del puntaje no coinciden, el puntaje se contó mal en algún momento.</p><p class='muted'>El puntaje del otro equipo y el número de sacador (1 o 2) no influyen aquí. Vale para partidos a 11, 15 y 21, duren lo que duren.</p>",simpleT:"La versión sencilla",simpleB:"<p>Anotan, cambian de lado. Es el único momento en que se mueven. 🏃</p><p>¿Puntaje 1? Cambiaron una vez. Están del otro lado.<br>¿Puntaje 2? Cambiaron dos veces. De vuelta en casa.<br>¿Puntaje 3? Una, dos, tres veces. Otra vez del otro lado.</p><p><b>Impar = otro lado. Par = casa.</b></p><p class='muted'>Un truco: levanten un dedo cada vez que cambien de lado. El número de dedos es su puntaje.</p>"},
pt:{title:"Par ou ímpar: onde ficar nas duplas de pickleball",h1:"A pontuação de vocês diz onde ficar.",lede:"Pontuação par: quem começou na direita está na direita. Ímpar: na esquerda.",check:"Conferir uma pontuação",q1:"Onde está quem começou na direita?",right:"Na direita",left:"Na esquerda",q2:"E a pontuação dessa dupla?",pick:"Escolha um lado.",ok:"Confere",bad:"Não confere",must:"Tem que ser {need}. Tente {opts}.",even:"par",odd:"ímpar",or:"ou",see:"Veja na prática",callLabel:"Anúncio do placar",youServe:"Vocês sacam",theyServe:"Eles sacam",server:"sacador",yourRight:"a direita de vocês",theirRight:"a direita deles",aStart:"A começou aqui",cStart:"C começou aqui",winUs:"Vocês ganham o rali",winThem:"Eles ganham o rali",watch:"Ver um jogo",pause:"Pausar",reset:"Recomeçar",init:"Toque em quem ganha. Fique de olho no jogador A.",mUs:"Ponto de vocês. A e B trocam de lado.",mThem:"Ponto deles. C e D trocam de lado.",mS1:"O sacador 1 perdeu. O parceiro saca. Ninguém se move.",mOut:"Troca de saque. Ninguém se move.",mOver:"Fim de jogo. Toque para jogar de novo.",mNew:"Novo jogo. Vocês sacam primeiro, 0-0-2.",you:"Vocês",them:"Eles",isRight:"{p} está na direita",isLeft:"{p} está na esquerda",why:"Por quê",whyP:"Vocês só trocam de lado quando a dupla ganha um ponto no próprio saque. Um ponto, uma troca. Pontuação ímpar: fora do lado inicial.",whyNote:"A dupla que recebe nunca se move.",pocket:"Versão de bolso",pk1:"Par: quem começou, na direita.",pk2:"Ímpar: na esquerda.",pk3:"Cada dupla, a sua pontuação.",EVEN:"PAR",ODD:"ÍMPAR",mathT:"A prova (para nerds)",mathB:"<p>Seja <i>s</i> a pontuação da dupla de vocês e <i>k</i> o número de vezes que a dupla trocou de lado.</p><ol><li>A dupla só pontua no próprio saque, e cada um desses pontos causa exatamente uma troca. Nada mais causa uma troca. Logo <i>s</i> = <i>k</i>.</li><li>Uma troca σ é a própria inversa: σ² = id. Depois de <i>k</i> trocas, vocês estão em σ<sup>k</sup>(início).</li><li>Logo vocês estão no lado inicial ⇔ <i>k</i> ≡ 0 (mod 2) ⇔ <i>s</i> ≡ 0 (mod 2). ∎</li></ol><p><b>Corolário:</b> se a posição e a paridade da pontuação não batem, a pontuação foi contada errado em algum momento.</p><p class='muted'>A pontuação da outra dupla e o número do sacador (1 ou 2) não influenciam aqui. Vale para jogos até 11, 15 e 21, durem o quanto durarem.</p>",simpleT:"A versão simples",simpleB:"<p>Pontuou, trocou de lado. É o único momento em que vocês se movem. 🏃</p><p>Pontuação 1? Trocaram uma vez. Estão do outro lado.<br>Pontuação 2? Trocaram duas vezes. De volta para casa.<br>Pontuação 3? Uma, duas, três vezes. Do outro lado de novo.</p><p><b>Ímpar = outro lado. Par = casa.</b></p><p class='muted'>Uma dica: levantem um dedo a cada troca de lado. O número de dedos é a pontuação de vocês.</p>"},
de:{title:"Gerade oder ungerade: Wo stehst du im Pickleball-Doppel?",h1:"Euer Spielstand zeigt, wo ihr steht.",lede:"Gerader Spielstand: Wer rechts angefangen hat, steht rechts. Ungerade: links.",check:"Spielstand prüfen",q1:"Wo steht, wer rechts angefangen hat?",right:"Rechts",left:"Links",q2:"Spielstand dieses Teams?",pick:"Wähle eine Seite.",ok:"Stimmt",bad:"Passt nicht",must:"Muss {need} sein. Vielleicht {opts}?",even:"gerade",odd:"ungerade",or:"oder",see:"So funktioniert es",callLabel:"Ansage",youServe:"Ihr schlagt auf",theyServe:"Gegner schlagen auf",server:"Aufschlag",yourRight:"eure rechte Seite",theirRight:"ihre rechte Seite",aStart:"A hat hier angefangen",cStart:"C hat hier angefangen",winUs:"Ihr gewinnt den Ballwechsel",winThem:"Gegner gewinnen den Ballwechsel",watch:"Spiel ansehen",pause:"Pause",reset:"Neu starten",init:"Tippe, wer gewinnt. Achte auf A.",mUs:"Euer Punkt. A und B tauschen.",mThem:"Punkt für die Gegner. C und D tauschen.",mS1:"Aufschlag 1 verloren. Partner schlägt auf. Niemand bewegt sich.",mOut:"Side Out. Niemand bewegt sich.",mOver:"Spiel vorbei. Tippe für ein neues Spiel.",mNew:"Neues Spiel. Ihr schlagt zuerst auf, 0-0-2.",you:"Ihr",them:"Gegner",isRight:"{p} steht rechts",isLeft:"{p} steht links",why:"Warum",whyP:"Ihr tauscht nur, wenn euer Team bei eigenem Aufschlag punktet. Ein Punkt, ein Tausch. Ungerade Punktzahl: weg von der Startseite.",whyNote:"Das annehmende Team bewegt sich nie.",pocket:"Für die Hosentasche",pk1:"Gerade: Starter rechts.",pk2:"Ungerade: Starter links.",pk3:"Jedes Team zählt für sich.",EVEN:"GERADE",ODD:"UNGER.",mathT:"Der Beweis (für Nerds)",mathB:"<p>Sei <i>s</i> euer Spielstand und <i>k</i> die Anzahl eurer Seitenwechsel.</p><ol><li>Ihr punktet nur bei eigenem Aufschlag, und jeder dieser Punkte löst genau einen Wechsel aus. Sonst nichts. Also <i>s</i> = <i>k</i>.</li><li>Ein Wechsel σ ist selbstinvers: σ² = id. Nach <i>k</i> Wechseln steht ihr bei σ<sup>k</sup>(Start).</li><li>Also: Startseite ⇔ <i>k</i> ≡ 0 (mod 2) ⇔ <i>s</i> ≡ 0 (mod 2). ∎</li></ol><p><b>Korollar:</b> Passen Position und Parität nicht zusammen, wurde der Spielstand irgendwo falsch gezählt.</p><p class='muted'>Der Spielstand der Gegner und die Aufschlagnummer (1 oder 2) spielen dafür keine Rolle. Gilt für Spiele bis 11, 15 und 21, egal wie lange sie dauern.</p>",simpleT:"Die einfache Version",simpleB:"<p>Ihr macht einen Punkt, ihr tauscht. Nur dann bewegt ihr euch. 🏃</p><p>Spielstand 1? Einmal getauscht. Ihr steht auf der anderen Seite.<br>Spielstand 2? Zweimal getauscht. Wieder zu Hause.<br>Spielstand 3? Eins, zwei, drei. Wieder drüben.</p><p><b>Ungerade = andere Seite. Gerade = zu Hause.</b></p><p class='muted'>Ein Trick: Bei jedem Wechsel einen Finger heben. Die Zahl der Finger ist euer Spielstand.</p>"},
fr:{title:"Pair ou impair : où se placer au pickleball en double",h1:"Votre score vous dit où vous placer.",lede:"Score pair : le joueur qui a commencé à droite est à droite. Impair : à gauche.",check:"Vérifier un score",q1:"Où est le joueur qui a commencé à droite ?",right:"À droite",left:"À gauche",q2:"Score de son équipe ?",pick:"Choisissez un côté.",ok:"C'est juste",bad:"Ça ne colle pas",must:"Il doit être {need}. Essayez {opts}.",even:"pair",odd:"impair",or:"ou",see:"En action",callLabel:"Annonce du score",youServe:"Vous servez",theyServe:"Ils servent",server:"serveur",yourRight:"votre droite",theirRight:"leur droite",aStart:"A a commencé ici",cStart:"C a commencé ici",winUs:"Vous gagnez l'échange",winThem:"Ils gagnent l'échange",watch:"Voir une partie",pause:"Pause",reset:"Recommencer",init:"Touchez qui gagne. Regardez A.",mUs:"Votre point. A et B changent de côté.",mThem:"Leur point. C et D changent de côté.",mS1:"Le serveur 1 perd. Son partenaire sert. Personne ne bouge.",mOut:"Changement de service. Personne ne bouge.",mOver:"Partie terminée. Touchez pour rejouer.",mNew:"Nouvelle partie. Vous servez en premier, 0-0-2.",you:"Vous",them:"Eux",isRight:"{p} est à droite",isLeft:"{p} est à gauche",why:"Pourquoi",whyP:"Vous ne changez de côté que lorsque votre équipe marque sur son propre service. Un point, un changement. Score impair : hors de votre côté de départ.",whyNote:"L'équipe qui reçoit ne bouge jamais.",pocket:"Version de poche",pk1:"Pair : joueur de départ à droite.",pk2:"Impair : joueur de départ à gauche.",pk3:"Chaque équipe, son propre score.",EVEN:"PAIR",ODD:"IMPAIR",mathT:"La preuve (pour les matheux)",mathB:"<p>Soit <i>s</i> le score de votre équipe et <i>k</i> le nombre de changements de côté.</p><ol><li>Votre équipe ne marque que sur son propre service, et chacun de ces points provoque exactement un changement. Rien d'autre. Donc <i>s</i> = <i>k</i>.</li><li>Un changement σ est son propre inverse : σ² = id. Après <i>k</i> changements, vous êtes en σ<sup>k</sup>(départ).</li><li>Donc côté de départ ⇔ <i>k</i> ≡ 0 (mod 2) ⇔ <i>s</i> ≡ 0 (mod 2). ∎</li></ol><p><b>Corollaire :</b> si position et parité ne concordent pas, le score a été mal compté quelque part.</p><p class='muted'>Le score adverse et le numéro du serveur (1 ou 2) ne jouent aucun rôle ici. Valable pour les parties en 11, 15 et 21, quelle que soit leur durée.</p>",simpleT:"La version simple",simpleB:"<p>Vous marquez, vous changez de côté. C'est le seul moment où vous bougez. 🏃</p><p>Score 1 ? Un changement. Vous êtes de l'autre côté.<br>Score 2 ? Deux changements. Retour à la maison.<br>Score 3 ? Un, deux, trois. De nouveau en face.</p><p><b>Impair = autre côté. Pair = maison.</b></p><p class='muted'>Une astuce : levez un doigt à chaque changement de côté. Le nombre de doigts, c'est votre score.</p>"},
it:{title:"Pari o dispari: dove stare nel pickleball in doppio",h1:"Il vostro punteggio vi dice dove stare.",lede:"Punteggio pari: chi ha iniziato a destra è a destra. Dispari: a sinistra.",check:"Controlla un punteggio",q1:"Dov'è il giocatore che ha iniziato a destra?",right:"A destra",left:"A sinistra",q2:"Punteggio della sua squadra?",pick:"Scegli un lato.",ok:"Corretto",bad:"Non torna",must:"Deve essere {need}. Prova {opts}.",even:"pari",odd:"dispari",or:"o",see:"Guardalo in azione",callLabel:"Chiamata del punteggio",youServe:"Servite voi",theyServe:"Servono loro",server:"battitore",yourRight:"la vostra destra",theirRight:"la loro destra",aStart:"A ha iniziato qui",cStart:"C ha iniziato qui",winUs:"Vincete lo scambio",winThem:"Vincono lo scambio",watch:"Guarda una partita",pause:"Pausa",reset:"Ricomincia",init:"Tocca chi vince. Guarda A.",mUs:"Punto vostro. A e B si scambiano.",mThem:"Punto loro. C e D si scambiano.",mS1:"Il battitore 1 perde. Serve il compagno. Nessuno si muove.",mOut:"Cambio servizio. Nessuno si muove.",mOver:"Partita finita. Tocca per ricominciare.",mNew:"Nuova partita. Servite per primi, 0-0-2.",you:"Voi",them:"Loro",isRight:"{p} è a destra",isLeft:"{p} è a sinistra",why:"Perché",whyP:"Vi scambiate solo quando la vostra squadra fa punto sul proprio servizio. Un punto, uno scambio. Punteggio dispari: fuori dal lato di partenza.",whyNote:"La squadra in risposta non si muove mai.",pocket:"Versione tascabile",pk1:"Pari: chi ha iniziato è a destra.",pk2:"Dispari: è a sinistra.",pk3:"Ogni squadra, il suo punteggio.",EVEN:"PARI",ODD:"DISPARI",mathT:"La dimostrazione (per i nerd)",mathB:"<p>Sia <i>s</i> il punteggio della vostra squadra e <i>k</i> il numero di cambi di lato.</p><ol><li>Fate punto solo sul vostro servizio, e ognuno di quei punti causa esattamente un cambio. Nient'altro. Quindi <i>s</i> = <i>k</i>.</li><li>Un cambio σ è l'inverso di sé stesso: σ² = id. Dopo <i>k</i> cambi siete in σ<sup>k</sup>(partenza).</li><li>Quindi lato di partenza ⇔ <i>k</i> ≡ 0 (mod 2) ⇔ <i>s</i> ≡ 0 (mod 2). ∎</li></ol><p><b>Corollario:</b> se posizione e parità non coincidono, il punteggio è stato contato male da qualche parte.</p><p class='muted'>Il punteggio avversario e il numero del battitore (1 o 2) qui non c'entrano. Vale per partite a 11, 15 e 21, di qualsiasi durata.</p>",simpleT:"La versione semplice",simpleB:"<p>Fate punto, cambiate lato. È l'unico momento in cui vi muovete. 🏃</p><p>Punteggio 1? Un cambio. Siete dall'altra parte.<br>Punteggio 2? Due cambi. Di nuovo a casa.<br>Punteggio 3? Uno, due, tre. Di nuovo dall'altra parte.</p><p><b>Dispari = altro lato. Pari = casa.</b></p><p class='muted'>Un trucco: alzate un dito a ogni cambio di lato. Il numero di dita è il vostro punteggio.</p>"}
};

/* Strings added with the quiz. One key per line so they stay easy to diff and fix. */
var EXTRA = {
en:{
  toQuiz:"Test yourself: scoring quiz →",
  qTitle:"Pickleball doubles scoring quiz",
  qH1:"Scoring quiz",
  qBack:"← Odd or even",
  next:"Next",
  qRight:"Right.",
  qWrong:"Not quite.",
  qScore:"{r} of {n} right",
  qStreak:"streak {n}",
  topic:"Practise one topic",
  tAll:"Everything",
  tPoints:"Points",
  tCall:"The call",
  tServe:"Serving",
  tSides:"Sides",
  sitScores:"You {us} · Them {them}",
  sitFirst:"First serve of the game",
  yes:"Yes",
  no:"No",
  pWinUs:"You win the rally. What happens?",
  pWinThem:"They win the rally. What happens?",
  oPtUs:"Point for you",
  oPtThem:"Point for them",
  oSecond:"No point. {p} serves.",
  oOut:"No point. Side out.",
  pCall:"What's the call?",
  pNextUs:"You win the rally. What's the next call?",
  pNextThem:"They win the rally. What's the next call?",
  pWhoUs:"You win the rally. Who serves next?",
  pWhoThem:"They win the rally. Who serves next?",
  pRecv:"{p} is serving. Who receives?",
  pWhereUs:"Your team has {n}. {p} started on the right. Where is {p} now?",
  pWhereThem:"Their team has {n}. {p} started on the right. Where is {p} now?",
  pImpUs:"{p} started on the right. Which score is impossible for your team?",
  pImpThem:"{p} started on the right. Which score is impossible for their team?",
  pOver:"Is the game over?",
  xPoint:"Only the serving team scores. The server switches sides with their partner and serves again.",
  xSecond:"The receiving team never scores. Server 1 lost, so the partner serves. Nobody moves.",
  xOut:"The receiving team never scores. Server 2 lost, so the other team serves. Nobody moves.",
  xFirst:"The first serving team gets only one server (the 2 in 0-0-2), so it's a side out right away.",
  xNow:"New call: {call}.",
  xCall:"Serving team's score first, then the receivers', then the server number: {call}.",
  xStartCall:"The first serving team gets only one server, so every game starts on server 2: 0-0-2.",
  xSame:"Point for the serving team. {p} keeps serving, from the other side.",
  xPartner:"Server 1 lost the rally, so the partner serves next: {p}.",
  xOutHead:"Side out.",
  xRight:"Whoever is on the right serves first: {p}.",
  xDiag:"The serve always goes diagonally. {p} is in the diagonal box.",
  xEven:"{n} is even, so {p} is on the starting side: the right.",
  xOdd:"{n} is odd, so {p} is on the other side: the left.",
  xImpOdd:"{p} is off the starting side, so the score has to be odd. {n} is even.",
  xImpEven:"{p} is on the starting side, so the score has to be even. {n} is odd.",
  xOverYes:"Yes. Someone has 11 or more and leads by 2.",
  xOverNo11:"No. Nobody has 11 yet.",
  xOverNo2:"No. You have to win by 2.",
  rulesT:"The rules in six lines",
  rulesB:"<ol><li>Only the serving team can score.</li><li>Win the rally on your serve: one point. The server switches sides with their partner and serves again.</li><li>Lose the rally on your serve: no point. If server 1 lost, the partner serves. If server 2 lost, the other team serves (side out).</li><li>After a side out, whoever is on the right serves first. Every serve goes diagonally.</li><li>The call is three numbers: serving team's score, receiving team's score, server number. The game starts at 0-0-2 because the first team gets only one server.</li><li>Games go to 11. Win by 2.</li></ol>"
},
es:{
  toQuiz:"Ponte a prueba: quiz de puntaje →",
  qTitle:"Quiz de puntaje en dobles de pickleball",
  qH1:"Quiz de puntaje",
  qBack:"← Par o impar",
  next:"Siguiente",
  qRight:"Correcto.",
  qWrong:"No exactamente.",
  qScore:"{r} de {n} correctas",
  qStreak:"racha de {n}",
  topic:"Practica un tema",
  tAll:"Todo",
  tPoints:"Puntos",
  tCall:"El anuncio",
  tServe:"El saque",
  tSides:"Lados",
  sitScores:"Ustedes {us} · Ellos {them}",
  sitFirst:"Primer saque del partido",
  yes:"Sí",
  no:"No",
  pWinUs:"Ustedes ganan la jugada. ¿Qué pasa?",
  pWinThem:"Ellos ganan la jugada. ¿Qué pasa?",
  oPtUs:"Punto para ustedes",
  oPtThem:"Punto para ellos",
  oSecond:"Sin punto. Saca {p}.",
  oOut:"Sin punto. Cambio de saque.",
  pCall:"¿Cuál es el anuncio?",
  pNextUs:"Ustedes ganan la jugada. ¿Cuál es el siguiente anuncio?",
  pNextThem:"Ellos ganan la jugada. ¿Cuál es el siguiente anuncio?",
  pWhoUs:"Ustedes ganan la jugada. ¿Quién saca ahora?",
  pWhoThem:"Ellos ganan la jugada. ¿Quién saca ahora?",
  pRecv:"Saca {p}. ¿Quién recibe?",
  pWhereUs:"Su equipo tiene {n}. {p} empezó a la derecha. ¿Dónde está {p} ahora?",
  pWhereThem:"El equipo de ellos tiene {n}. {p} empezó a la derecha. ¿Dónde está {p} ahora?",
  pImpUs:"{p} empezó a la derecha. ¿Qué puntaje es imposible para su equipo?",
  pImpThem:"{p} empezó a la derecha. ¿Qué puntaje es imposible para el equipo de ellos?",
  pOver:"¿Terminó el partido?",
  xPoint:"Solo anota el equipo que saca. Quien saca cambia de lado con su compañero y vuelve a sacar.",
  xSecond:"El equipo que recibe nunca anota. El sacador 1 perdió, así que saca su compañero. Nadie se mueve.",
  xOut:"El equipo que recibe nunca anota. El sacador 2 perdió, así que saca el otro equipo. Nadie se mueve.",
  xFirst:"El primer equipo en sacar tiene un solo sacador (el 2 de 0-0-2), así que hay cambio de saque de inmediato.",
  xNow:"Nuevo anuncio: {call}.",
  xCall:"Primero el puntaje del equipo que saca, luego el del que recibe, luego el número de sacador: {call}.",
  xStartCall:"El primer equipo en sacar tiene un solo sacador, así que todo partido empieza con el sacador 2: 0-0-2.",
  xSame:"Punto para el equipo que saca. {p} sigue sacando, desde el otro lado.",
  xPartner:"El sacador 1 perdió la jugada, así que ahora saca su compañero: {p}.",
  xOutHead:"Cambio de saque.",
  xRight:"Saca primero quien esté a la derecha: {p}.",
  xDiag:"El saque siempre va en diagonal. {p} está en el cuadro diagonal.",
  xEven:"{n} es par, así que {p} está en su lado inicial: la derecha.",
  xOdd:"{n} es impar, así que {p} está del otro lado: la izquierda.",
  xImpOdd:"{p} está fuera de su lado inicial, así que el puntaje tiene que ser impar. {n} es par.",
  xImpEven:"{p} está en su lado inicial, así que el puntaje tiene que ser par. {n} es impar.",
  xOverYes:"Sí. Alguien tiene 11 o más y lleva 2 de ventaja.",
  xOverNo11:"No. Nadie tiene 11 todavía.",
  xOverNo2:"No. Hay que ganar por 2.",
  rulesT:"Las reglas en seis líneas",
  rulesB:"<ol><li>Solo puede anotar el equipo que saca.</li><li>Ganas la jugada con tu saque: un punto. Quien saca cambia de lado con su compañero y vuelve a sacar.</li><li>Pierdes la jugada con tu saque: sin punto. Si perdió el sacador 1, saca su compañero. Si perdió el sacador 2, saca el otro equipo (cambio de saque).</li><li>Después de un cambio de saque, saca primero quien esté a la derecha. Todo saque va en diagonal.</li><li>El anuncio son tres números: puntaje del equipo que saca, puntaje del equipo que recibe, número de sacador. El partido empieza en 0-0-2 porque el primer equipo tiene un solo sacador.</li><li>Se juega a 11. Hay que ganar por 2.</li></ol>"
},
pt:{
  toQuiz:"Teste seus conhecimentos: quiz de pontuação →",
  qTitle:"Quiz de pontuação nas duplas de pickleball",
  qH1:"Quiz de pontuação",
  qBack:"← Par ou ímpar",
  next:"Próxima",
  qRight:"Certo.",
  qWrong:"Não exatamente.",
  qScore:"{r} de {n} certas",
  qStreak:"sequência de {n}",
  topic:"Pratique um tema",
  tAll:"Tudo",
  tPoints:"Pontos",
  tCall:"O anúncio",
  tServe:"O saque",
  tSides:"Lados",
  sitScores:"Vocês {us} · Eles {them}",
  sitFirst:"Primeiro saque do jogo",
  yes:"Sim",
  no:"Não",
  pWinUs:"Vocês ganham o rali. O que acontece?",
  pWinThem:"Eles ganham o rali. O que acontece?",
  oPtUs:"Ponto para vocês",
  oPtThem:"Ponto para eles",
  oSecond:"Sem ponto. {p} saca.",
  oOut:"Sem ponto. Troca de saque.",
  pCall:"Qual é o anúncio?",
  pNextUs:"Vocês ganham o rali. Qual é o próximo anúncio?",
  pNextThem:"Eles ganham o rali. Qual é o próximo anúncio?",
  pWhoUs:"Vocês ganham o rali. Quem saca agora?",
  pWhoThem:"Eles ganham o rali. Quem saca agora?",
  pRecv:"{p} está sacando. Quem recebe?",
  pWhereUs:"A dupla de vocês tem {n}. {p} começou na direita. Onde está {p} agora?",
  pWhereThem:"A dupla deles tem {n}. {p} começou na direita. Onde está {p} agora?",
  pImpUs:"{p} começou na direita. Que pontuação é impossível para a dupla de vocês?",
  pImpThem:"{p} começou na direita. Que pontuação é impossível para a dupla deles?",
  pOver:"O jogo acabou?",
  xPoint:"Só a dupla que saca pontua. Quem saca troca de lado com o parceiro e saca de novo.",
  xSecond:"A dupla que recebe nunca pontua. O sacador 1 perdeu, então o parceiro saca. Ninguém se move.",
  xOut:"A dupla que recebe nunca pontua. O sacador 2 perdeu, então a outra dupla saca. Ninguém se move.",
  xFirst:"A primeira dupla a sacar tem só um sacador (o 2 de 0-0-2), então a troca de saque é imediata.",
  xNow:"Novo anúncio: {call}.",
  xCall:"Primeiro a pontuação da dupla que saca, depois a da que recebe, depois o número do sacador: {call}.",
  xStartCall:"A primeira dupla a sacar tem só um sacador, então todo jogo começa com o sacador 2: 0-0-2.",
  xSame:"Ponto para a dupla que saca. {p} continua sacando, do outro lado.",
  xPartner:"O sacador 1 perdeu o rali, então agora o parceiro saca: {p}.",
  xOutHead:"Troca de saque.",
  xRight:"Quem está na direita saca primeiro: {p}.",
  xDiag:"O saque sempre vai na diagonal. {p} está na área diagonal.",
  xEven:"{n} é par, então {p} está no lado inicial: a direita.",
  xOdd:"{n} é ímpar, então {p} está do outro lado: a esquerda.",
  xImpOdd:"{p} está fora do lado inicial, então a pontuação tem que ser ímpar. {n} é par.",
  xImpEven:"{p} está no lado inicial, então a pontuação tem que ser par. {n} é ímpar.",
  xOverYes:"Sim. Alguém tem 11 ou mais e está 2 à frente.",
  xOverNo11:"Não. Ninguém tem 11 ainda.",
  xOverNo2:"Não. É preciso vencer por 2.",
  rulesT:"As regras em seis linhas",
  rulesB:"<ol><li>Só a dupla que saca pode pontuar.</li><li>Ganhou o rali no seu saque: um ponto. Quem saca troca de lado com o parceiro e saca de novo.</li><li>Perdeu o rali no seu saque: sem ponto. Se o sacador 1 perdeu, o parceiro saca. Se o sacador 2 perdeu, a outra dupla saca (troca de saque).</li><li>Depois de uma troca de saque, quem está na direita saca primeiro. Todo saque vai na diagonal.</li><li>O anúncio tem três números: pontuação da dupla que saca, pontuação da dupla que recebe, número do sacador. O jogo começa em 0-0-2 porque a primeira dupla tem só um sacador.</li><li>Os jogos vão até 11. É preciso vencer por 2.</li></ol>"
},
de:{
  toQuiz:"Teste dich: Quiz zur Zählweise →",
  qTitle:"Quiz zur Zählweise im Pickleball-Doppel",
  qH1:"Quiz zur Zählweise",
  qBack:"← Erklärung",
  next:"Weiter",
  qRight:"Richtig.",
  qWrong:"Nicht ganz.",
  qScore:"{r} von {n} richtig",
  qStreak:"Serie {n}",
  topic:"Ein Thema üben",
  tAll:"Alles",
  tPoints:"Punkte",
  tCall:"Die Ansage",
  tServe:"Aufschlag",
  tSides:"Seiten",
  sitScores:"Ihr {us} · Gegner {them}",
  sitFirst:"Erster Aufschlag des Spiels",
  yes:"Ja",
  no:"Nein",
  pWinUs:"Ihr gewinnt den Ballwechsel. Was passiert?",
  pWinThem:"Die Gegner gewinnen den Ballwechsel. Was passiert?",
  oPtUs:"Punkt für euch",
  oPtThem:"Punkt für die Gegner",
  oSecond:"Kein Punkt. {p} schlägt auf.",
  oOut:"Kein Punkt. Side Out.",
  pCall:"Wie lautet die Ansage?",
  pNextUs:"Ihr gewinnt den Ballwechsel. Wie lautet die nächste Ansage?",
  pNextThem:"Die Gegner gewinnen den Ballwechsel. Wie lautet die nächste Ansage?",
  pWhoUs:"Ihr gewinnt den Ballwechsel. Wer schlägt als Nächstes auf?",
  pWhoThem:"Die Gegner gewinnen den Ballwechsel. Wer schlägt als Nächstes auf?",
  pRecv:"{p} schlägt auf. Wer nimmt an?",
  pWhereUs:"Euer Team hat {n}. {p} hat rechts angefangen. Wo steht {p} jetzt?",
  pWhereThem:"Die Gegner haben {n}. {p} hat rechts angefangen. Wo steht {p} jetzt?",
  pImpUs:"{p} hat rechts angefangen. Welcher Spielstand ist für euer Team unmöglich?",
  pImpThem:"{p} hat rechts angefangen. Welcher Spielstand ist für die Gegner unmöglich?",
  pOver:"Ist das Spiel vorbei?",
  xPoint:"Nur das aufschlagende Team punktet. Wer aufschlägt, tauscht mit dem Partner die Seite und schlägt wieder auf.",
  xSecond:"Das annehmende Team punktet nie. Aufschlag 1 verloren, also schlägt der Partner auf. Niemand bewegt sich.",
  xOut:"Das annehmende Team punktet nie. Aufschlag 2 verloren, also schlägt das andere Team auf. Niemand bewegt sich.",
  xFirst:"Das Team, das zuerst aufschlägt, hat nur einen Aufschlag (die 2 in 0-0-2). Also sofort Side Out.",
  xNow:"Neue Ansage: {call}.",
  xCall:"Erst der Spielstand des aufschlagenden Teams, dann der des annehmenden, dann die Aufschlagnummer: {call}.",
  xStartCall:"Das Team, das zuerst aufschlägt, hat nur einen Aufschlag. Deshalb beginnt jedes Spiel mit Aufschlag 2: 0-0-2.",
  xSame:"Punkt für das aufschlagende Team. {p} schlägt weiter auf, jetzt von der anderen Seite.",
  xPartner:"Aufschlag 1 verloren, also schlägt jetzt der Partner auf: {p}.",
  xOutHead:"Side Out.",
  xRight:"Wer rechts steht, schlägt zuerst auf: {p}.",
  xDiag:"Der Aufschlag geht immer diagonal. {p} steht im diagonalen Feld.",
  xEven:"{n} ist gerade, also steht {p} auf der Startseite: rechts.",
  xOdd:"{n} ist ungerade, also steht {p} auf der anderen Seite: links.",
  xImpOdd:"{p} steht nicht auf der Startseite, also muss der Spielstand ungerade sein. {n} ist gerade.",
  xImpEven:"{p} steht auf der Startseite, also muss der Spielstand gerade sein. {n} ist ungerade.",
  xOverYes:"Ja. Ein Team hat mindestens 11 und zwei Punkte Vorsprung.",
  xOverNo11:"Nein. Noch hat niemand 11.",
  xOverNo2:"Nein. Man braucht zwei Punkte Vorsprung.",
  rulesT:"Die Regeln in sechs Zeilen",
  rulesB:"<ol><li>Nur das aufschlagende Team kann punkten.</li><li>Ballwechsel bei eigenem Aufschlag gewonnen: ein Punkt. Wer aufschlägt, tauscht mit dem Partner die Seite und schlägt wieder auf.</li><li>Ballwechsel bei eigenem Aufschlag verloren: kein Punkt. Nach Aufschlag 1 schlägt der Partner auf. Nach Aufschlag 2 schlägt das andere Team auf (Side Out).</li><li>Nach einem Side Out schlägt zuerst auf, wer rechts steht. Jeder Aufschlag geht diagonal.</li><li>Die Ansage besteht aus drei Zahlen: Spielstand des aufschlagenden Teams, Spielstand des annehmenden Teams, Aufschlagnummer. Das Spiel beginnt bei 0-0-2, weil das erste Team nur einen Aufschlag hat.</li><li>Gespielt wird bis 11, mit zwei Punkten Vorsprung.</li></ol>"
},
fr:{
  toQuiz:"Testez-vous : le quiz du score →",
  qTitle:"Quiz : compter les points au pickleball en double",
  qH1:"Quiz du score",
  qBack:"← Explication",
  next:"Suivant",
  qRight:"Exact.",
  qWrong:"Pas tout à fait.",
  qScore:"{r} sur {n}",
  qStreak:"série de {n}",
  topic:"Travailler un thème",
  tAll:"Tout",
  tPoints:"Points",
  tCall:"L'annonce",
  tServe:"Service",
  tSides:"Côtés",
  sitScores:"Vous {us} · Eux {them}",
  sitFirst:"Premier service de la partie",
  yes:"Oui",
  no:"Non",
  pWinUs:"Vous gagnez l'échange. Que se passe-t-il ?",
  pWinThem:"Ils gagnent l'échange. Que se passe-t-il ?",
  oPtUs:"Point pour vous",
  oPtThem:"Point pour eux",
  oSecond:"Pas de point. {p} sert.",
  oOut:"Pas de point. Changement de service.",
  pCall:"Quelle est l'annonce ?",
  pNextUs:"Vous gagnez l'échange. Quelle est la prochaine annonce ?",
  pNextThem:"Ils gagnent l'échange. Quelle est la prochaine annonce ?",
  pWhoUs:"Vous gagnez l'échange. Qui sert ensuite ?",
  pWhoThem:"Ils gagnent l'échange. Qui sert ensuite ?",
  pRecv:"{p} sert. Qui reçoit ?",
  pWhereUs:"Votre équipe a {n}. {p} a commencé à droite. Où est {p} maintenant ?",
  pWhereThem:"Leur équipe a {n}. {p} a commencé à droite. Où est {p} maintenant ?",
  pImpUs:"{p} a commencé à droite. Quel score est impossible pour votre équipe ?",
  pImpThem:"{p} a commencé à droite. Quel score est impossible pour leur équipe ?",
  pOver:"La partie est-elle terminée ?",
  xPoint:"Seule l'équipe au service marque. Le serveur change de côté avec son partenaire et sert de nouveau.",
  xSecond:"L'équipe qui reçoit ne marque jamais. Le serveur 1 a perdu, donc son partenaire sert. Personne ne bouge.",
  xOut:"L'équipe qui reçoit ne marque jamais. Le serveur 2 a perdu, donc l'autre équipe sert. Personne ne bouge.",
  xFirst:"L'équipe qui sert en premier n'a qu'un seul serveur (le 2 de 0-0-2). Le service change donc tout de suite.",
  xNow:"Nouvelle annonce : {call}.",
  xCall:"D'abord le score de l'équipe au service, puis celui de l'équipe qui reçoit, puis le numéro du serveur : {call}.",
  xStartCall:"L'équipe qui sert en premier n'a qu'un seul serveur. Chaque partie commence donc au serveur 2 : 0-0-2.",
  xSame:"Point pour l'équipe au service. {p} continue de servir, depuis l'autre côté.",
  xPartner:"Le serveur 1 a perdu l'échange, donc son partenaire sert ensuite : {p}.",
  xOutHead:"Changement de service.",
  xRight:"Le joueur placé à droite sert en premier : {p}.",
  xDiag:"Le service part toujours en diagonale. {p} est dans le carré en diagonale.",
  xEven:"{n} est pair, donc {p} est du côté de départ : à droite.",
  xOdd:"{n} est impair, donc {p} est de l'autre côté : à gauche.",
  xImpOdd:"{p} n'est pas du côté de départ, donc le score doit être impair. {n} est pair.",
  xImpEven:"{p} est du côté de départ, donc le score doit être pair. {n} est impair.",
  xOverYes:"Oui. Une équipe a au moins 11 points et deux points d'avance.",
  xOverNo11:"Non. Personne n'a encore 11 points.",
  xOverNo2:"Non. Il faut deux points d'écart.",
  rulesT:"Les règles en six lignes",
  rulesB:"<ol><li>Seule l'équipe au service peut marquer.</li><li>Échange gagné sur votre service : un point. Le serveur change de côté avec son partenaire et sert de nouveau.</li><li>Échange perdu sur votre service : pas de point. Si le serveur 1 a perdu, son partenaire sert. Si le serveur 2 a perdu, l'autre équipe sert (changement de service).</li><li>Après un changement de service, le joueur placé à droite sert en premier. Chaque service part en diagonale.</li><li>L'annonce comporte trois chiffres : score de l'équipe au service, score de l'équipe qui reçoit, numéro du serveur. La partie commence à 0-0-2, car la première équipe n'a qu'un seul serveur.</li><li>Une partie se joue en 11 points, avec deux points d'écart.</li></ol>"
},
it:{
  toQuiz:"Mettiti alla prova: quiz sul punteggio →",
  qTitle:"Quiz sul punteggio del pickleball in doppio",
  qH1:"Quiz sul punteggio",
  qBack:"← Spiegazione",
  next:"Avanti",
  qRight:"Giusto.",
  qWrong:"Non proprio.",
  qScore:"{r} su {n}",
  qStreak:"serie di {n}",
  topic:"Allenati su un argomento",
  tAll:"Tutto",
  tPoints:"Punti",
  tCall:"La chiamata",
  tServe:"Servizio",
  tSides:"Lati",
  sitScores:"Voi {us} · Loro {them}",
  sitFirst:"Primo servizio della partita",
  yes:"Sì",
  no:"No",
  pWinUs:"Vincete lo scambio. Cosa succede?",
  pWinThem:"Vincono lo scambio. Cosa succede?",
  oPtUs:"Punto per voi",
  oPtThem:"Punto per loro",
  oSecond:"Nessun punto. Serve {p}.",
  oOut:"Nessun punto. Cambio servizio.",
  pCall:"Qual è la chiamata?",
  pNextUs:"Vincete lo scambio. Qual è la prossima chiamata?",
  pNextThem:"Vincono lo scambio. Qual è la prossima chiamata?",
  pWhoUs:"Vincete lo scambio. Chi serve adesso?",
  pWhoThem:"Vincono lo scambio. Chi serve adesso?",
  pRecv:"Serve {p}. Chi risponde?",
  pWhereUs:"La vostra squadra ha {n}. {p} ha iniziato a destra. Dov'è {p} adesso?",
  pWhereThem:"La loro squadra ha {n}. {p} ha iniziato a destra. Dov'è {p} adesso?",
  pImpUs:"{p} ha iniziato a destra. Quale punteggio è impossibile per la vostra squadra?",
  pImpThem:"{p} ha iniziato a destra. Quale punteggio è impossibile per la loro squadra?",
  pOver:"La partita è finita?",
  xPoint:"Fa punto solo la squadra al servizio. Chi serve cambia lato con il compagno e serve di nuovo.",
  xSecond:"La squadra in risposta non fa mai punto. Il battitore 1 ha perso, quindi serve il compagno. Nessuno si muove.",
  xOut:"La squadra in risposta non fa mai punto. Il battitore 2 ha perso, quindi serve l'altra squadra. Nessuno si muove.",
  xFirst:"La squadra che serve per prima ha un solo battitore (il 2 di 0-0-2). Quindi il servizio cambia subito.",
  xNow:"Nuova chiamata: {call}.",
  xCall:"Prima il punteggio di chi serve, poi quello di chi risponde, poi il numero del battitore: {call}.",
  xStartCall:"La squadra che serve per prima ha un solo battitore. Per questo ogni partita inizia dal battitore 2: 0-0-2.",
  xSame:"Punto per la squadra al servizio. {p} continua a servire, dall'altro lato.",
  xPartner:"Il battitore 1 ha perso lo scambio, quindi adesso serve il compagno: {p}.",
  xOutHead:"Cambio servizio.",
  xRight:"Serve per primo chi si trova a destra: {p}.",
  xDiag:"Il servizio va sempre in diagonale. {p} è nel riquadro in diagonale.",
  xEven:"{n} è pari, quindi {p} è sul lato di partenza: a destra.",
  xOdd:"{n} è dispari, quindi {p} è sull'altro lato: a sinistra.",
  xImpOdd:"{p} non è sul lato di partenza, quindi il punteggio deve essere dispari. {n} è pari.",
  xImpEven:"{p} è sul lato di partenza, quindi il punteggio deve essere pari. {n} è dispari.",
  xOverYes:"Sì. Una squadra ha almeno 11 punti e due di vantaggio.",
  xOverNo11:"No. Nessuno è ancora arrivato a 11.",
  xOverNo2:"No. Servono due punti di scarto.",
  rulesT:"Le regole in sei righe",
  rulesB:"<ol><li>Può fare punto solo la squadra al servizio.</li><li>Scambio vinto sul vostro servizio: un punto. Chi serve cambia lato con il compagno e serve di nuovo.</li><li>Scambio perso sul vostro servizio: nessun punto. Se ha perso il battitore 1, serve il compagno. Se ha perso il battitore 2, serve l'altra squadra (cambio servizio).</li><li>Dopo un cambio servizio, serve per primo chi si trova a destra. Ogni servizio va in diagonale.</li><li>La chiamata ha tre numeri: punteggio di chi serve, punteggio di chi risponde, numero del battitore. La partita inizia da 0-0-2 perché la prima squadra ha un solo battitore.</li><li>Si gioca a 11, con due punti di scarto.</li></ol>"
}
};
/* Strings for the stacking pages. The Even player started the game on the right, the Odd player on the left. */
var STACK = {
en:{
  navStack:"Stacking →",
  toStack:"Learn stacking: which side now? →",
  toRight:"Right-side player? The simple page →",
  toFull:"All about stacking →",
  sTitle:"Stacking in pickleball doubles: which side now?",
  rTitle:"Serve-only stacking: the right-side player",
  sH1:"Stacking: which side now?",
  rFor:"For the right-side player, the Even player",
  sLede:"When your team serves, the Even player always ends up on the right.",
  sLedeB:"On every rally, the Even player ends up on the right.",
  sWhat:"Stacking: both players line up on the same side. Once the ball is hit, each one moves to their own side.",
  kServe:"Serve-only stacking",
  kBoth:"Serve and return stacking",
  kServeT:"Stack only when your team serves. When they serve, nobody slides.",
  kBothT:"Stack when your team serves, and when they serve too.",
  swLabel:"Also stack when they serve",
  vH:"Watch it in 30 seconds",
  vGo:"Watch the 30-second video",
  vD:"Clay player 2 is the Even player, clay player 1 is the Odd player. When your score is odd and your team serves, both line up on the server's side, then one slides after the serve. When they serve, nobody slides. No sound.",
  vDb:"This video shows serve-only stacking, so nobody slides when they serve. With return stacking on, you stack then too. No sound.",
  vA:"Clay video of serve-only stacking, 30 seconds, no sound",
  swOff:"Off: serve-only stacking",
  swOn:"On: return stacking too",
  pEven:"Even player",
  pOdd:"Odd player",
  eH:"Even or odd?",
  eWho:"The Even player starts the game on the right. The Odd player starts on the left.",
  eRule:"The score names the player in the right box.",
  eWhy:"Your team swaps boxes only when it wins a point on its own serve. So each point flips the score and the players together.",
  eTap:"Tap + to win a point.",
  eNowE:"{n} is even: the Even player is in the right box.",
  eNowO:"{n} is odd: the Odd player is in the right box.",
  rScore:"Your team's score",
  rServing:"Serving",
  sMode:"See it or play it",
  sSee:"See it",
  sPlay:"Play it",
  rTry:"Now you try",
  sHint:"Three spots. Pick one.",
  sYes:"Yes!",
  askE:"Where does the Even player stand? Tap the court.",
  askO:"Where does the Odd player stand? Tap the court.",
  wYou:"The Even player serves.",
  wMate:"The Odd player serves.",
  lIn:"Your team serves again.",
  lPoint:"Point for your team!",
  lTheirs:"Their point.",
  lSecond:"Second server.",
  lSwap:"Trade sides.",
  serveYouEven:"The Even player serves from the right. No stack needed.",
  serveMateEven:"The Odd player serves from the left. No stack needed.",
  serveYouOdd:"Stack! The Even player serves from the left. The Odd player waits behind the baseline, on their left.",
  serveMateOdd:"Stack! The Odd player serves from the right. The Even player waits behind the baseline, on their right.",
  recvYouOdd:"Stack! The Even player returns from the left. The Odd player waits off the left side.",
  recvMateOdd:"Stack! The Odd player returns from the right. The Even player waits off the right side.",
  recvOdd:"Odd score: the Odd player is on the right, the Even player on the left.",
  recvEven:"Even score: the Even player is on the right, the Odd player on the left.",
  goRight:"No sliding. The Even player plays this rally on the right.",
  goLeft:"No sliding. The Even player plays this rally on the left.",
  goYouServe:"After the serve, the Even player slides right. The Odd player steps in on the left.",
  goMateServe:"After the serve, the Even player steps in on the right. The Odd player slides left.",
  goYouReturn:"After the return, the Even player slides right. The Odd player steps in on the left.",
  goMateReturn:"After the return, the Even player steps in on the right. The Odd player slides left.",
  bServe:"Hit the serve",
  bTheirs:"They hit the serve",
  bNext:"Next rally",
  bNew:"New game",
  bWe:"Your team wins it",
  bThey:"They win it",
  sWin:"Game! Your team wins.",
  sLose:"Game over. They win.",
  spL:"Left",
  spR:"Right",
  spO:"Off court",
  cH:"At a glance",
  cNote:"Even or odd is always your own team's score.",
  tH:"Want to move less?",
  tBase:"When your team serves, both players start behind the baseline, and stay back until the return bounces.",
  tOdd:"The server stands close to the center line. The Even player waits just to their right, already on the right side, and barely moves.",
  tEven:"Serve from close to the center line. Then the right side is only a step or two away.",
  rAny:"Any serve",
  rYou:"Even player serves",
  rMate:"Odd player serves",
  rThem:"They serve",
  rYouB:"Even player serves or returns",
  rMateB:"Odd player serves or returns",
  c1:"Even player right, Odd player left. Nobody slides.",
  c2:"Both line up on the left. After the serve, the Even player slides right.",
  c3:"Both line up on the right. After the serve, the Odd player slides left.",
  c4:"Even player left, Odd player right. Nobody slides.",
  c2b:"Both line up on the left. After the hit, the Even player slides right.",
  c3b:"Both line up on the right. After the hit, the Odd player slides left.",
  r1:"Be on the right.",
  r2:"Serve from the left, then slide right.",
  r3:"Wait behind the baseline, to the server's right. After the serve, step in.",
  r4:"Stay on the left.",
  r2b:"Start on the left, then slide right.",
  r3b:"Wait off the right side. After the hit, step in.",
  x1:"Even score: the Even player is on the right.",
  x2:"Odd score, Even player serves: serve from the left, then slide right.",
  x3:"Odd score, Odd player serves: the Even player waits behind the baseline, to the server's right, then steps in.",
  x4:"Odd score, they serve: the Even player stays on the left.",
  x5:"Odd score, Even player returns: return from the left, then slide right.",
  x6:"Odd score, Odd player returns: the Even player waits off the right side, then steps in.",
  rToYou:"They serve to the Even player.",
  rToMate:"They serve to the Odd player."
},
es:{
  navStack:"Stacking →",
  toStack:"Aprende stacking: ¿de qué lado ahora? →",
  toRight:"¿Juegas a la derecha? La página sencilla →",
  toFull:"Todo sobre el stacking →",
  sTitle:"Stacking en dobles de pickleball: ¿de qué lado ahora?",
  rTitle:"Stacking solo al sacar: el jugador de la derecha",
  sH1:"Stacking: ¿de qué lado ahora?",
  rFor:"Para quien juega a la derecha: el jugador par",
  sLede:"Cuando saca tu equipo, el jugador par siempre termina a la derecha.",
  sLedeB:"En cada jugada, el jugador par termina a la derecha.",
  sWhat:"Stacking: los dos se colocan del mismo lado. Después del golpe, cada uno va a su lado.",
  kServe:"Stacking solo al sacar",
  kBoth:"Stacking al sacar y al devolver",
  kServeT:"Solo hay stacking cuando saca tu equipo. Cuando sacan ellos, nadie cambia.",
  kBothT:"Hay stacking cuando saca tu equipo y también cuando sacan ellos.",
  swLabel:"Stacking también cuando sacan ellos",
  vH:"Míralo en 30 segundos",
  vGo:"Ver el video de 30 segundos",
  vD:"La figura 2 es el jugador par y la figura 1 es el impar. Si tu puntaje es impar y saca tu equipo, los dos se ponen del lado del que saca y, después del saque, uno se cambia. Cuando sacan ellos, nadie se cambia. Sin sonido, con texto en inglés.",
  vDb:"Este video muestra el stacking solo al sacar, así que nadie se cambia cuando sacan ellos. Con el stacking también al devolver, lo hacen en ese caso. Sin sonido, con texto en inglés.",
  vA:"Video de plastilina sobre el stacking solo al sacar, 30 segundos, sin sonido",
  swOff:"No: solo al sacar",
  swOn:"Sí: también al devolver",
  pEven:"Jugador par",
  pOdd:"Jugador impar",
  eH:"¿Par o impar?",
  eWho:"El jugador par empieza el partido a la derecha. El jugador impar empieza a la izquierda.",
  eRule:"El puntaje te dice quién está en el cuadro derecho.",
  eWhy:"Tu equipo solo cambia de cuadro cuando gana un punto con su propio saque. Así, cada punto cambia a la vez el puntaje y los jugadores.",
  eTap:"Toca + para ganar un punto.",
  eNowE:"{n} es par: el jugador par está en el cuadro derecho.",
  eNowO:"{n} es impar: el jugador impar está en el cuadro derecho.",
  rScore:"Puntaje de tu equipo",
  rServing:"Saque",
  sMode:"Míralo o juégalo",
  sSee:"Míralo",
  sPlay:"Juégalo",
  rTry:"Ahora tú",
  sHint:"Tres lugares. Elige uno.",
  sYes:"¡Sí!",
  askE:"¿Dónde se para el jugador par? Toca la cancha.",
  askO:"¿Dónde se para el jugador impar? Toca la cancha.",
  wYou:"Saca el jugador par.",
  wMate:"Saca el jugador impar.",
  lIn:"Vuelve a sacar tu equipo.",
  lPoint:"¡Punto para tu equipo!",
  lTheirs:"Punto de ellos.",
  lSecond:"Segundo sacador.",
  lSwap:"Cambien de lado.",
  serveYouEven:"El jugador par saca desde la derecha. No hace falta stacking.",
  serveMateEven:"El jugador impar saca desde la izquierda. No hace falta stacking.",
  serveYouOdd:"¡Stacking! El jugador par saca desde la izquierda. El impar espera detrás de la línea de fondo, a su izquierda.",
  serveMateOdd:"¡Stacking! El jugador impar saca desde la derecha. El par espera detrás de la línea de fondo, a su derecha.",
  recvYouOdd:"¡Stacking! El jugador par devuelve desde la izquierda. El impar espera fuera, a la izquierda.",
  recvMateOdd:"¡Stacking! El jugador impar devuelve desde la derecha. El par espera fuera, a la derecha.",
  recvOdd:"Puntaje impar: el jugador impar está a la derecha y el par a la izquierda.",
  recvEven:"Puntaje par: el jugador par está a la derecha y el impar a la izquierda.",
  goRight:"Nadie cambia. El jugador par juega esta jugada a la derecha.",
  goLeft:"Nadie cambia. El jugador par juega esta jugada a la izquierda.",
  goYouServe:"Después del saque, el jugador par pasa a la derecha. El impar entra por la izquierda.",
  goMateServe:"Después del saque, el jugador par entra por la derecha. El impar pasa a la izquierda.",
  goYouReturn:"Después de la devolución, el jugador par pasa a la derecha. El impar entra por la izquierda.",
  goMateReturn:"Después de la devolución, el jugador par entra por la derecha. El impar pasa a la izquierda.",
  bServe:"Hacer el saque",
  bTheirs:"Ellos sacan",
  bNext:"Siguiente jugada",
  bNew:"Partido nuevo",
  bWe:"Gana tu equipo",
  bThey:"Ganan ellos",
  sWin:"¡Partido! Gana tu equipo.",
  sLose:"Fin del partido. Ganan ellos.",
  spL:"Izquierda",
  spR:"Derecha",
  spO:"Fuera",
  cH:"De un vistazo",
  cNote:"Par o impar es siempre el puntaje de tu propio equipo.",
  tH:"¿Quieres moverte menos?",
  tBase:"Cuando saca tu equipo, los dos empiezan detrás de la línea de fondo y se quedan atrás hasta que bote la devolución.",
  tOdd:"El que saca se pone cerca de la línea central. El jugador par espera justo a su derecha, ya en su lado, y casi no se mueve.",
  tEven:"Saca cerca de la línea central. Así el lado derecho queda a solo uno o dos pasos.",
  rAny:"Saque quien saque",
  rYou:"Saca el jugador par",
  rMate:"Saca el jugador impar",
  rThem:"Sacan ellos",
  rYouB:"Saca o devuelve el jugador par",
  rMateB:"Saca o devuelve el jugador impar",
  c1:"El par a la derecha, el impar a la izquierda. Nadie cambia.",
  c2:"Los dos a la izquierda. Después del saque, el par pasa a la derecha.",
  c3:"Los dos a la derecha. Después del saque, el impar pasa a la izquierda.",
  c4:"El par a la izquierda, el impar a la derecha. Nadie cambia.",
  c2b:"Los dos a la izquierda. Después del golpe, el par pasa a la derecha.",
  c3b:"Los dos a la derecha. Después del golpe, el impar pasa a la izquierda.",
  r1:"Ponte a la derecha.",
  r2:"Saca desde la izquierda y luego pasa a la derecha.",
  r3:"Espera detrás de la línea de fondo, a la derecha del que saca. Después del saque, entra.",
  r4:"Quédate a la izquierda.",
  r2b:"Empieza a la izquierda y luego pasa a la derecha.",
  r3b:"Espera fuera, a la derecha. Después del golpe, entra.",
  x1:"Puntaje par: el jugador par está a la derecha.",
  x2:"Puntaje impar, saca el jugador par: saca desde la izquierda y luego pasa a la derecha.",
  x3:"Puntaje impar, saca el jugador impar: el par espera detrás de la línea de fondo, a la derecha del que saca, y luego entra.",
  x4:"Puntaje impar, sacan ellos: el jugador par se queda a la izquierda.",
  x5:"Puntaje impar, devuelve el jugador par: devuelve desde la izquierda y luego pasa a la derecha.",
  x6:"Puntaje impar, devuelve el jugador impar: el par espera fuera, a la derecha, y luego entra.",
  rToYou:"Le sacan al jugador par.",
  rToMate:"Le sacan al jugador impar."
},
pt:{
  navStack:"Stacking →",
  toStack:"Aprenda stacking: de que lado agora? →",
  toRight:"Joga na direita? A página simples →",
  toFull:"Tudo sobre stacking →",
  sTitle:"Stacking nas duplas de pickleball: de que lado agora?",
  rTitle:"Stacking só no saque: o jogador da direita",
  sH1:"Stacking: de que lado agora?",
  rFor:"Para quem joga na direita: o jogador par",
  sLede:"Quando a sua dupla saca, o jogador par sempre acaba na direita.",
  sLedeB:"Em todo rali, o jogador par acaba na direita.",
  sWhat:"Stacking: os dois se posicionam do mesmo lado. Depois da batida, cada um vai para o seu lado.",
  kServe:"Stacking só no saque",
  kBoth:"Stacking no saque e na devolução",
  kServeT:"Só há stacking quando a sua dupla saca. Quando eles sacam, ninguém troca.",
  kBothT:"Há stacking quando a sua dupla saca e também quando eles sacam.",
  swLabel:"Stacking também quando eles sacam",
  vH:"Veja em 30 segundos",
  vGo:"Ver o vídeo de 30 segundos",
  vD:"O boneco 2 é o jogador par e o boneco 1 é o ímpar. Quando a sua pontuação é ímpar e o seu time saca, os dois ficam do lado de quem saca e, depois do saque, um troca. Quando eles sacam, ninguém troca. Sem som, com texto em inglês.",
  vDb:"Este vídeo mostra o stacking só no saque, então ninguém troca quando eles sacam. Com o stacking também na devolução, vocês fazem nessa hora. Sem som, com texto em inglês.",
  vA:"Vídeo de massinha sobre o stacking só no saque, 30 segundos, sem som",
  swOff:"Não: só no saque",
  swOn:"Sim: também na devolução",
  pEven:"Jogador par",
  pOdd:"Jogador ímpar",
  eH:"Par ou ímpar?",
  eWho:"O jogador par começa o jogo na direita. O jogador ímpar começa na esquerda.",
  eRule:"A pontuação diz quem está na área da direita.",
  eWhy:"A dupla só troca de área quando ganha um ponto no próprio saque. Assim, cada ponto muda a pontuação e os jogadores ao mesmo tempo.",
  eTap:"Toque em + para ganhar um ponto.",
  eNowE:"{n} é par: o jogador par está na área da direita.",
  eNowO:"{n} é ímpar: o jogador ímpar está na área da direita.",
  rScore:"Pontuação da sua dupla",
  rServing:"Saque",
  sMode:"Veja ou jogue",
  sSee:"Veja",
  sPlay:"Jogue",
  rTry:"Agora é com você",
  sHint:"Três lugares. Escolha um.",
  sYes:"Isso!",
  askE:"Onde fica o jogador par? Toque na quadra.",
  askO:"Onde fica o jogador ímpar? Toque na quadra.",
  wYou:"O jogador par saca.",
  wMate:"O jogador ímpar saca.",
  lIn:"O saque volta para a sua dupla.",
  lPoint:"Ponto da sua dupla!",
  lTheirs:"Ponto deles.",
  lSecond:"Segundo sacador.",
  lSwap:"Troquem de lado.",
  serveYouEven:"O jogador par saca da direita. Não precisa de stacking.",
  serveMateEven:"O jogador ímpar saca da esquerda. Não precisa de stacking.",
  serveYouOdd:"Stacking! O jogador par saca da esquerda. O ímpar espera atrás da linha de fundo, à esquerda dele.",
  serveMateOdd:"Stacking! O jogador ímpar saca da direita. O par espera atrás da linha de fundo, à direita dele.",
  recvYouOdd:"Stacking! O jogador par devolve da esquerda. O ímpar espera fora, à esquerda.",
  recvMateOdd:"Stacking! O jogador ímpar devolve da direita. O par espera fora, à direita.",
  recvOdd:"Pontuação ímpar: o jogador ímpar fica na direita e o par na esquerda.",
  recvEven:"Pontuação par: o jogador par fica na direita e o ímpar na esquerda.",
  goRight:"Ninguém troca. O jogador par joga este rali na direita.",
  goLeft:"Ninguém troca. O jogador par joga este rali na esquerda.",
  goYouServe:"Depois do saque, o jogador par vai para a direita. O ímpar entra pela esquerda.",
  goMateServe:"Depois do saque, o jogador par entra pela direita. O ímpar vai para a esquerda.",
  goYouReturn:"Depois da devolução, o jogador par vai para a direita. O ímpar entra pela esquerda.",
  goMateReturn:"Depois da devolução, o jogador par entra pela direita. O ímpar vai para a esquerda.",
  bServe:"Sacar",
  bTheirs:"Eles sacam",
  bNext:"Próximo rali",
  bNew:"Novo jogo",
  bWe:"Sua dupla ganha",
  bThey:"Eles ganham",
  sWin:"Fim de jogo! Sua dupla venceu.",
  sLose:"Fim de jogo. Eles venceram.",
  spL:"Esquerda",
  spR:"Direita",
  spO:"Fora",
  cH:"Num piscar de olhos",
  cNote:"Par ou ímpar é sempre a pontuação da própria dupla.",
  tH:"Quer se mover menos?",
  tBase:"Quando o seu time saca, os dois começam atrás da linha de fundo e ficam atrás até a devolução quicar.",
  tOdd:"Quem saca fica perto da linha central. O jogador par espera logo à direita, já no lado dele, e quase não se move.",
  tEven:"Saque perto da linha central. Assim o lado direito fica a só um ou dois passos.",
  rAny:"Qualquer saque",
  rYou:"O jogador par saca",
  rMate:"O jogador ímpar saca",
  rThem:"Eles sacam",
  rYouB:"O jogador par saca ou devolve",
  rMateB:"O jogador ímpar saca ou devolve",
  c1:"O par na direita, o ímpar na esquerda. Ninguém troca.",
  c2:"Os dois na esquerda. Depois do saque, o par vai para a direita.",
  c3:"Os dois na direita. Depois do saque, o ímpar vai para a esquerda.",
  c4:"O par na esquerda, o ímpar na direita. Ninguém troca.",
  c2b:"Os dois na esquerda. Depois da batida, o par vai para a direita.",
  c3b:"Os dois na direita. Depois da batida, o ímpar vai para a esquerda.",
  r1:"Fique na direita.",
  r2:"Saque da esquerda e depois vá para a direita.",
  r3:"Espere atrás da linha de fundo, à direita de quem saca. Depois do saque, entre.",
  r4:"Fique na esquerda.",
  r2b:"Comece na esquerda e depois vá para a direita.",
  r3b:"Espere fora, à direita. Depois da batida, entre.",
  x1:"Pontuação par: o jogador par fica na direita.",
  x2:"Pontuação ímpar, o jogador par saca: saque da esquerda e depois vá para a direita.",
  x3:"Pontuação ímpar, o jogador ímpar saca: o par espera atrás da linha de fundo, à direita de quem saca, e depois entra.",
  x4:"Pontuação ímpar, eles sacam: o jogador par fica na esquerda.",
  x5:"Pontuação ímpar, o jogador par devolve: devolva da esquerda e depois vá para a direita.",
  x6:"Pontuação ímpar, o jogador ímpar devolve: o par espera fora, à direita, e depois entra.",
  rToYou:"Eles sacam no jogador par.",
  rToMate:"Eles sacam no jogador ímpar."
},
de:{
  navStack:"Stacking →",
  toStack:"Stacking lernen: Welche Seite jetzt? →",
  toRight:"Du spielst rechts? Die einfache Seite →",
  toFull:"Alles über Stacking →",
  sTitle:"Stacking im Pickleball-Doppel: Welche Seite jetzt?",
  rTitle:"Stacking nur bei Aufschlag: rechte Seite",
  sH1:"Stacking: Welche Seite jetzt?",
  rFor:"Für die rechte Seite: Spieler Gerade",
  sLede:"Wenn euer Team aufschlägt, spielt Spieler Gerade am Ende immer rechts.",
  sLedeB:"In jedem Ballwechsel spielt Spieler Gerade am Ende rechts.",
  sWhat:"Stacking: Beide stellen sich auf dieselbe Seite. Nach dem Schlag geht jeder auf seine Seite.",
  kServe:"Stacking nur bei Aufschlag",
  kBoth:"Stacking bei Aufschlag und Return",
  kServeT:"Stacking nur, wenn euer Team aufschlägt. Schlagen die Gegner auf, wechselt niemand.",
  kBothT:"Stacking, wenn euer Team aufschlägt, und auch, wenn die Gegner aufschlagen.",
  swLabel:"Stacking auch, wenn die Gegner aufschlagen",
  vH:"In 30 Sekunden ansehen",
  vGo:"Das 30-Sekunden-Video ansehen",
  vD:"Figur 2 ist Spieler Gerade, Figur 1 ist Spieler Ungerade. Ist euer Punktestand ungerade und euer Team schlägt auf, stehen beide auf der Seite des Aufschlägers, und nach dem Aufschlag wechselt einer. Schlagen die Gegner auf, wechselt niemand. Ohne Ton, Text auf Englisch.",
  vDb:"Dieses Video zeigt Stacking nur bei Aufschlag, darum wechselt niemand, wenn die Gegner aufschlagen. Mit Stacking auch beim Return stackt ihr auch dann. Ohne Ton, Text auf Englisch.",
  vA:"Knetvideo zum Stacking nur bei Aufschlag, 30 Sekunden, ohne Ton",
  swOff:"Aus: nur bei Aufschlag",
  swOn:"An: auch beim Return",
  pEven:"Spieler Gerade",
  pOdd:"Spieler Ungerade",
  eH:"Gerade oder ungerade?",
  eWho:"Spieler Gerade startet rechts ins Spiel. Spieler Ungerade startet links.",
  eRule:"Der Spielstand sagt, wer im rechten Feld steht.",
  eWhy:"Euer Team tauscht die Felder nur, wenn es bei eigenem Aufschlag punktet. So wechseln mit jedem Punkt Spielstand und Spieler zusammen.",
  eTap:"Tippe auf + für einen Punkt.",
  eNowE:"{n} ist gerade: Spieler Gerade steht im rechten Feld.",
  eNowO:"{n} ist ungerade: Spieler Ungerade steht im rechten Feld.",
  rScore:"Stand eures Teams",
  rServing:"Aufschlag",
  sMode:"Ansehen oder spielen",
  sSee:"Ansehen",
  sPlay:"Spielen",
  rTry:"Jetzt du",
  sHint:"Drei Plätze. Wähle einen.",
  sYes:"Ja!",
  askE:"Wo steht Spieler Gerade? Tippe aufs Feld.",
  askO:"Wo steht Spieler Ungerade? Tippe aufs Feld.",
  wYou:"Spieler Gerade schlägt auf.",
  wMate:"Spieler Ungerade schlägt auf.",
  lIn:"Euer Team hat wieder Aufschlag.",
  lPoint:"Punkt für euer Team!",
  lTheirs:"Punkt für die Gegner.",
  lSecond:"Zweiter Aufschlag.",
  lSwap:"Tauscht die Seiten.",
  serveYouEven:"Spieler Gerade schlägt von rechts auf. Kein Stacking nötig.",
  serveMateEven:"Spieler Ungerade schlägt von links auf. Kein Stacking nötig.",
  serveYouOdd:"Stacking! Gerade schlägt von links auf. Ungerade wartet links daneben, hinter der Grundlinie.",
  serveMateOdd:"Stacking! Ungerade schlägt von rechts auf. Gerade wartet rechts daneben, hinter der Grundlinie.",
  recvYouOdd:"Stacking! Gerade nimmt links an. Ungerade wartet links neben dem Feld.",
  recvMateOdd:"Stacking! Ungerade nimmt rechts an. Gerade wartet rechts neben dem Feld.",
  recvOdd:"Stand ungerade: Spieler Ungerade steht rechts, Spieler Gerade links.",
  recvEven:"Stand gerade: Spieler Gerade steht rechts, Spieler Ungerade links.",
  goRight:"Kein Wechsel. Spieler Gerade spielt diesen Ballwechsel rechts.",
  goLeft:"Kein Wechsel. Spieler Gerade spielt diesen Ballwechsel links.",
  goYouServe:"Nach dem Aufschlag geht Gerade nach rechts. Ungerade kommt links ins Feld.",
  goMateServe:"Nach dem Aufschlag kommt Gerade rechts ins Feld. Ungerade geht nach links.",
  goYouReturn:"Nach dem Return geht Gerade nach rechts. Ungerade kommt links ins Feld.",
  goMateReturn:"Nach dem Return kommt Gerade rechts ins Feld. Ungerade geht nach links.",
  bServe:"Aufschlagen",
  bTheirs:"Gegner schlagen auf",
  bNext:"Nächster Ballwechsel",
  bNew:"Neues Spiel",
  bWe:"Euer Team gewinnt",
  bThey:"Gegner gewinnen",
  sWin:"Spiel! Euer Team gewinnt.",
  sLose:"Spiel vorbei. Die Gegner gewinnen.",
  spL:"Links",
  spR:"Rechts",
  spO:"Draußen",
  cH:"Auf einen Blick",
  cNote:"Es zählt immer der Stand eures eigenen Teams.",
  tH:"Weniger laufen?",
  tBase:"Schlägt euer Team auf, starten beide hinter der Grundlinie und bleiben hinten, bis der Return aufspringt.",
  tOdd:"Der Aufschläger steht nah an der Mittellinie. Gerade wartet direkt rechts daneben, schon auf der richtigen Seite, und bewegt sich kaum.",
  tEven:"Schlag nah an der Mittellinie auf. Dann sind es nur ein, zwei Schritte nach rechts.",
  rAny:"Egal, wer aufschlägt",
  rYou:"Gerade schlägt auf",
  rMate:"Ungerade schlägt auf",
  rThem:"Gegner schlagen auf",
  rYouB:"Gerade schlägt auf oder nimmt an",
  rMateB:"Ungerade schlägt auf oder nimmt an",
  c1:"Gerade rechts, Ungerade links. Niemand wechselt.",
  c2:"Beide links. Nach dem Aufschlag geht Gerade nach rechts.",
  c3:"Beide rechts. Nach dem Aufschlag geht Ungerade nach links.",
  c4:"Gerade links, Ungerade rechts. Niemand wechselt.",
  c2b:"Beide links. Nach dem Schlag geht Gerade nach rechts.",
  c3b:"Beide rechts. Nach dem Schlag geht Ungerade nach links.",
  r1:"Steh rechts.",
  r2:"Schlag von links auf, dann geh nach rechts.",
  r3:"Warte hinter der Grundlinie, rechts vom Aufschläger. Nach dem Aufschlag gehst du rein.",
  r4:"Bleib links.",
  r2b:"Fang links an, dann geh nach rechts.",
  r3b:"Warte rechts neben dem Feld. Nach dem Schlag gehst du rein.",
  x1:"Stand gerade: Spieler Gerade steht rechts.",
  x2:"Stand ungerade, Gerade schlägt auf: von links aufschlagen, dann nach rechts.",
  x3:"Stand ungerade, Ungerade schlägt auf: Gerade wartet hinter der Grundlinie, rechts vom Aufschläger, und geht dann rein.",
  x4:"Stand ungerade, Gegner schlagen auf: Spieler Gerade bleibt links.",
  x5:"Stand ungerade, Gerade nimmt an: links annehmen, dann nach rechts.",
  x6:"Stand ungerade, Ungerade nimmt an: Gerade wartet rechts neben dem Feld und geht dann rein.",
  rToYou:"Die Gegner schlagen auf Spieler Gerade auf.",
  rToMate:"Die Gegner schlagen auf Spieler Ungerade auf."
},
fr:{
  navStack:"Stacking →",
  toStack:"Apprendre le stacking : quel côté ? →",
  toRight:"Vous jouez à droite ? La page simple →",
  toFull:"Tout sur le stacking →",
  sTitle:"Le stacking au pickleball en double : quel côté maintenant ?",
  rTitle:"Stacking au service seulement : le joueur de droite",
  sH1:"Stacking : quel côté maintenant ?",
  rFor:"Pour le joueur de droite : le joueur pair",
  sLede:"Quand votre équipe sert, le joueur pair finit toujours à droite.",
  sLedeB:"À chaque échange, le joueur pair finit à droite.",
  sWhat:"Le stacking : les deux joueurs se placent du même côté. Après la frappe, chacun rejoint son côté.",
  kServe:"Stacking au service seulement",
  kBoth:"Stacking au service et au retour",
  kServeT:"Stacking seulement quand votre équipe sert. Quand ils servent, personne ne change.",
  kBothT:"Stacking quand votre équipe sert, et aussi quand ils servent.",
  swLabel:"Stacking aussi quand ils servent",
  vH:"À voir en 30 secondes",
  vGo:"Voir la vidéo de 30 secondes",
  vD:"La figurine 2 est le joueur pair, la figurine 1 est le joueur impair. Quand votre score est impair et que votre équipe sert, les deux se placent du côté du serveur, puis l'un change après le service. Quand ils servent, personne ne change. Sans son, texte en anglais.",
  vDb:"Cette vidéo montre le stacking au service seulement, donc personne ne change quand ils servent. Avec le stacking au retour aussi, vous le faites également à ce moment-là. Sans son, texte en anglais.",
  vA:"Vidéo en pâte à modeler sur le stacking au service seulement, 30 secondes, sans son",
  swOff:"Non : au service seulement",
  swOn:"Oui : au retour aussi",
  pEven:"Joueur pair",
  pOdd:"Joueur impair",
  eH:"Pair ou impair ?",
  eWho:"Le joueur pair commence la partie à droite. Le joueur impair commence à gauche.",
  eRule:"Le score dit qui est dans le carré de droite.",
  eWhy:"Votre équipe ne change de carré que lorsqu'elle marque sur son propre service. Chaque point change donc le score et les joueurs en même temps.",
  eTap:"Touchez + pour marquer un point.",
  eNowE:"{n} est pair : le joueur pair est dans le carré de droite.",
  eNowO:"{n} est impair : le joueur impair est dans le carré de droite.",
  rScore:"Score de votre équipe",
  rServing:"Au service",
  sMode:"Voir ou jouer",
  sSee:"Voir",
  sPlay:"Jouer",
  rTry:"À vous de jouer",
  sHint:"Trois places. Choisissez.",
  sYes:"Oui !",
  askE:"Où se place le joueur pair ? Touchez le terrain.",
  askO:"Où se place le joueur impair ? Touchez le terrain.",
  wYou:"Le joueur pair sert.",
  wMate:"Le joueur impair sert.",
  lIn:"Votre équipe sert de nouveau.",
  lPoint:"Point pour votre équipe !",
  lTheirs:"Leur point.",
  lSecond:"Deuxième serveur.",
  lSwap:"Changez de côté.",
  serveYouEven:"Le joueur pair sert depuis la droite. Pas besoin de stacking.",
  serveMateEven:"Le joueur impair sert depuis la gauche. Pas besoin de stacking.",
  serveYouOdd:"Stacking ! Le joueur pair sert depuis la gauche. L'impair attend derrière la ligne de fond, à sa gauche.",
  serveMateOdd:"Stacking ! Le joueur impair sert depuis la droite. Le pair attend derrière la ligne de fond, à sa droite.",
  recvYouOdd:"Stacking ! Le joueur pair retourne depuis la gauche. L'impair attend dehors, à gauche.",
  recvMateOdd:"Stacking ! Le joueur impair retourne depuis la droite. Le pair attend dehors, à droite.",
  recvOdd:"Score impair : le joueur impair est à droite, le pair à gauche.",
  recvEven:"Score pair : le joueur pair est à droite, l'impair à gauche.",
  goRight:"Personne ne change. Le joueur pair joue cet échange à droite.",
  goLeft:"Personne ne change. Le joueur pair joue cet échange à gauche.",
  goYouServe:"Après le service, le joueur pair passe à droite. L'impair entre à gauche.",
  goMateServe:"Après le service, le joueur pair entre à droite. L'impair passe à gauche.",
  goYouReturn:"Après le retour, le joueur pair passe à droite. L'impair entre à gauche.",
  goMateReturn:"Après le retour, le joueur pair entre à droite. L'impair passe à gauche.",
  bServe:"Servir",
  bTheirs:"Ils servent",
  bNext:"Échange suivant",
  bNew:"Nouvelle partie",
  bWe:"Votre équipe gagne",
  bThey:"Ils gagnent",
  sWin:"Partie ! Votre équipe gagne.",
  sLose:"Partie terminée. Ils gagnent.",
  spL:"Gauche",
  spR:"Droite",
  spO:"Dehors",
  cH:"En un coup d'œil",
  cNote:"Pair ou impair : c'est toujours le score de votre propre équipe.",
  tH:"Envie de moins bouger ?",
  tBase:"Quand votre équipe sert, les deux partent derrière la ligne de fond et restent au fond jusqu'au rebond du retour.",
  tOdd:"Le serveur se place près de la ligne centrale. Le joueur pair attend juste à sa droite, déjà de son côté, et bouge à peine.",
  tEven:"Servez près de la ligne centrale. Le côté droit n'est alors qu'à un ou deux pas.",
  rAny:"Peu importe qui sert",
  rYou:"Le joueur pair sert",
  rMate:"Le joueur impair sert",
  rThem:"Ils servent",
  rYouB:"Le joueur pair sert ou retourne",
  rMateB:"Le joueur impair sert ou retourne",
  c1:"Le pair à droite, l'impair à gauche. Personne ne change.",
  c2:"Les deux à gauche. Après le service, le pair passe à droite.",
  c3:"Les deux à droite. Après le service, l'impair passe à gauche.",
  c4:"Le pair à gauche, l'impair à droite. Personne ne change.",
  c2b:"Les deux à gauche. Après la frappe, le pair passe à droite.",
  c3b:"Les deux à droite. Après la frappe, l'impair passe à gauche.",
  r1:"Placez-vous à droite.",
  r2:"Servez depuis la gauche, puis passez à droite.",
  r3:"Attendez derrière la ligne de fond, à droite du serveur. Après le service, entrez.",
  r4:"Restez à gauche.",
  r2b:"Partez de la gauche, puis passez à droite.",
  r3b:"Attendez hors du terrain, à droite. Après la frappe, entrez.",
  x1:"Score pair : le joueur pair est à droite.",
  x2:"Score impair, le joueur pair sert : servez depuis la gauche, puis passez à droite.",
  x3:"Score impair, le joueur impair sert : le pair attend derrière la ligne de fond, à droite du serveur, puis entre.",
  x4:"Score impair, ils servent : le joueur pair reste à gauche.",
  x5:"Score impair, le joueur pair retourne : retournez depuis la gauche, puis passez à droite.",
  x6:"Score impair, le joueur impair retourne : le pair attend dehors, à droite, puis entre.",
  rToYou:"Ils servent sur le joueur pair.",
  rToMate:"Ils servent sur le joueur impair."
},
it:{
  navStack:"Stacking →",
  toStack:"Impara lo stacking: da che lato ora? →",
  toRight:"Giochi a destra? La pagina semplice →",
  toFull:"Tutto sullo stacking →",
  sTitle:"Lo stacking nel pickleball in doppio: da che lato ora?",
  rTitle:"Stacking solo al servizio: il giocatore di destra",
  sH1:"Stacking: da che lato ora?",
  rFor:"Per chi gioca a destra: il giocatore pari",
  sLede:"Quando serve la tua squadra, il giocatore pari finisce sempre a destra.",
  sLedeB:"In ogni scambio, il giocatore pari finisce a destra.",
  sWhat:"Stacking: i due si mettono dallo stesso lato. Dopo il colpo, ognuno va dal suo lato.",
  kServe:"Stacking solo al servizio",
  kBoth:"Stacking al servizio e in risposta",
  kServeT:"Stacking solo quando serve la tua squadra. Quando servono loro, nessuno si sposta.",
  kBothT:"Stacking quando serve la tua squadra e anche quando servono loro.",
  swLabel:"Stacking anche quando servono loro",
  vH:"Guardalo in 30 secondi",
  vGo:"Guarda il video di 30 secondi",
  vD:"Il pupazzo 2 è il giocatore pari, il pupazzo 1 è il dispari. Quando il vostro punteggio è dispari e serve la tua squadra, tutti e due si mettono dal lato di chi serve e, dopo il servizio, uno si sposta. Quando servono loro, nessuno si sposta. Senza audio, testo in inglese.",
  vDb:"Questo video mostra lo stacking solo al servizio, quindi nessuno si sposta quando servono loro. Con lo stacking anche in risposta, lo fate anche in quel caso. Senza audio, testo in inglese.",
  vA:"Video in plastilina sullo stacking solo al servizio, 30 secondi, senza audio",
  swOff:"No: solo al servizio",
  swOn:"Sì: anche in risposta",
  pEven:"Giocatore pari",
  pOdd:"Giocatore dispari",
  eH:"Pari o dispari?",
  eWho:"Il giocatore pari inizia la partita a destra. Il giocatore dispari inizia a sinistra.",
  eRule:"Il punteggio dice chi sta nel riquadro di destra.",
  eWhy:"La squadra si scambia i riquadri solo quando fa punto sul proprio servizio. Così ogni punto cambia insieme il punteggio e i giocatori.",
  eTap:"Tocca + per fare un punto.",
  eNowE:"{n} è pari: il giocatore pari sta nel riquadro di destra.",
  eNowO:"{n} è dispari: il giocatore dispari sta nel riquadro di destra.",
  rScore:"Punteggio della tua squadra",
  rServing:"Al servizio",
  sMode:"Guarda o gioca",
  sSee:"Guarda",
  sPlay:"Gioca",
  rTry:"Ora prova tu",
  sHint:"Tre posti. Scegline uno.",
  sYes:"Sì!",
  askE:"Dove sta il giocatore pari? Tocca il campo.",
  askO:"Dove sta il giocatore dispari? Tocca il campo.",
  wYou:"Serve il giocatore pari.",
  wMate:"Serve il giocatore dispari.",
  lIn:"La tua squadra serve di nuovo.",
  lPoint:"Punto per la tua squadra!",
  lTheirs:"Punto loro.",
  lSecond:"Secondo battitore.",
  lSwap:"Scambiatevi di lato.",
  serveYouEven:"Il giocatore pari serve da destra. Lo stacking non serve.",
  serveMateEven:"Il giocatore dispari serve da sinistra. Lo stacking non serve.",
  serveYouOdd:"Stacking! Il giocatore pari serve da sinistra. Il dispari aspetta dietro la linea di fondo, alla sua sinistra.",
  serveMateOdd:"Stacking! Il giocatore dispari serve da destra. Il pari aspetta dietro la linea di fondo, alla sua destra.",
  recvYouOdd:"Stacking! Il giocatore pari risponde da sinistra. Il dispari aspetta fuori, a sinistra.",
  recvMateOdd:"Stacking! Il giocatore dispari risponde da destra. Il pari aspetta fuori, a destra.",
  recvOdd:"Punteggio dispari: il giocatore dispari sta a destra, il pari a sinistra.",
  recvEven:"Punteggio pari: il giocatore pari sta a destra, il dispari a sinistra.",
  goRight:"Nessuno si sposta. Il giocatore pari gioca questo scambio a destra.",
  goLeft:"Nessuno si sposta. Il giocatore pari gioca questo scambio a sinistra.",
  goYouServe:"Dopo il servizio, il giocatore pari va a destra. Il dispari entra da sinistra.",
  goMateServe:"Dopo il servizio, il giocatore pari entra da destra. Il dispari va a sinistra.",
  goYouReturn:"Dopo la risposta, il giocatore pari va a destra. Il dispari entra da sinistra.",
  goMateReturn:"Dopo la risposta, il giocatore pari entra da destra. Il dispari va a sinistra.",
  bServe:"Servi",
  bTheirs:"Servono loro",
  bNext:"Prossimo scambio",
  bNew:"Nuova partita",
  bWe:"Vince la tua squadra",
  bThey:"Vincono loro",
  sWin:"Partita! Vince la tua squadra.",
  sLose:"Partita finita. Vincono loro.",
  spL:"Sinistra",
  spR:"Destra",
  spO:"Fuori",
  cH:"A colpo d'occhio",
  cNote:"Pari o dispari è sempre il punteggio della tua squadra.",
  tH:"Vuoi muoverti di meno?",
  tBase:"Quando serve la tua squadra, tutti e due partono dietro la linea di fondo e restano indietro finché la risposta non rimbalza.",
  tOdd:"Chi serve sta vicino alla linea centrale. Il giocatore pari aspetta subito alla sua destra, già dal suo lato, e si muove appena.",
  tEven:"Servi vicino alla linea centrale. Così il lato destro è a solo uno o due passi.",
  rAny:"Chiunque serva",
  rYou:"Serve il giocatore pari",
  rMate:"Serve il giocatore dispari",
  rThem:"Servono loro",
  rYouB:"Serve o risponde il giocatore pari",
  rMateB:"Serve o risponde il giocatore dispari",
  c1:"Il pari a destra, il dispari a sinistra. Nessuno si sposta.",
  c2:"Tutti e due a sinistra. Dopo il servizio, il pari va a destra.",
  c3:"Tutti e due a destra. Dopo il servizio, il dispari va a sinistra.",
  c4:"Il pari a sinistra, il dispari a destra. Nessuno si sposta.",
  c2b:"Tutti e due a sinistra. Dopo il colpo, il pari va a destra.",
  c3b:"Tutti e due a destra. Dopo il colpo, il dispari va a sinistra.",
  r1:"Mettiti a destra.",
  r2:"Servi da sinistra, poi vai a destra.",
  r3:"Aspetta dietro la linea di fondo, a destra di chi serve. Dopo il servizio, entra.",
  r4:"Resta a sinistra.",
  r2b:"Parti da sinistra, poi vai a destra.",
  r3b:"Aspetta fuori, a destra. Dopo il colpo, entra.",
  x1:"Punteggio pari: il giocatore pari sta a destra.",
  x2:"Punteggio dispari, serve il giocatore pari: servi da sinistra, poi vai a destra.",
  x3:"Punteggio dispari, serve il giocatore dispari: il pari aspetta dietro la linea di fondo, a destra di chi serve, poi entra.",
  x4:"Punteggio dispari, servono loro: il giocatore pari resta a sinistra.",
  x5:"Punteggio dispari, risponde il giocatore pari: rispondi da sinistra, poi vai a destra.",
  x6:"Punteggio dispari, risponde il giocatore dispari: il pari aspetta fuori, a destra, poi entra.",
  rToYou:"Servono sul giocatore pari.",
  rToMate:"Servono sul giocatore dispari."
}
};
[EXTRA, STACK].forEach(function(set){
  Object.keys(set).forEach(function(l){ Object.keys(set[l]).forEach(function(k){ T[l][k] = set[l][k]; }); });
});

/* ---------- language ---------- */
var lang = "en", listeners = [];
function t(k, v){
  var s = T[lang][k] != null ? T[lang][k] : T.en[k];
  if(v){ Object.keys(v).forEach(function(x){ s = s.split("{"+x+"}").join(v[x]); }); }
  return s;
}
function each(sel, fn){ Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
/* A language code we have strings for, or null. "DE", "de-CH" and "de" all give "de". */
function known(l){
  l = String(l || "").slice(0,2).toLowerCase();
  return Object.prototype.hasOwnProperty.call(T, l) ? l : null;
}
function setLang(l){
  lang = known(l) || "en";
  var root = document.documentElement;
  root.lang = lang;
  document.title = t(root.getAttribute("data-title") || "title");
  each("[data-i]", function(el){ el.textContent = t(el.getAttribute("data-i")); });
  each("[data-first]", function(el){ el.textContent = t(el.getAttribute("data-first")).charAt(0); });
  each("[data-ih]", function(el){ el.innerHTML = t(el.getAttribute("data-ih")); });
  each("[data-ia]", function(el){ el.setAttribute("aria-label", t(el.getAttribute("data-ia"))); });
  each(".langs button", function(b){ b.setAttribute("aria-pressed", b.getAttribute("data-lang")===lang); });
  /* Links between the pages carry the language, in case storage is blocked. */
  each("a[data-keep-lang]", function(a){ a.setAttribute("href", a.getAttribute("href").split("?")[0] + "?lang=" + lang); });
  try{ localStorage.setItem("lang", lang); }catch(e){}
  try{ var u = new URL(location.href); u.searchParams.set("lang", lang); history.replaceState(null, "", u); }catch(e){}
  listeners.forEach(function(fn){ fn(); });
}
function initLang(onChange){
  if(onChange) listeners.push(onChange);
  each(".langs button", function(b){ b.onclick = function(){ setLang(b.getAttribute("data-lang")); }; });
  /* The link, then the saved choice, then the browser. A code we do not have is skipped, not turned into English. */
  var start = null;
  try{ start = known(new URLSearchParams(location.search).get("lang")); }catch(e){}
  if(!start){ try{ start = known(localStorage.getItem("lang")); }catch(e){} }
  if(!start){ start = known(navigator.language); }
  setLang(start);
}

/* ---------- rules ---------- */
var partner = {A:"B",B:"A",C:"D",D:"C"};
var teamOf = {A:"us",B:"us",C:"them",D:"them"};
function other(team){ return team==="us" ? "them" : "us"; }
/* right: who stands on each team's right. first: still the opening service turn, which has one server only. */
function fresh(){ return { us:0, them:0, serving:"us", num:2, server:"A", right:{us:"A",them:"C"}, first:true, done:false }; }
function copy(s){ return { us:s.us, them:s.them, serving:s.serving, num:s.num, server:s.server, right:{us:s.right.us,them:s.right.them}, first:s.first, done:s.done }; }
function sideOf(s, p){ return s.right[teamOf[p]] === p ? "right" : "left"; }
function callOf(s){ return s[s.serving]+"-"+s[other(s.serving)]+"-"+s.num; }
/* One rally won by team w. Returns the new state and what happened: "point", "second" or "sideout". */
function step(s, w){
  var n = copy(s), srv = s.serving, ev;
  if(w === srv){ n[srv]++; n.right[srv] = partner[n.right[srv]]; ev = "point"; }
  else if(s.num === 1){ n.num = 2; n.server = partner[s.server]; ev = "second"; }
  else { n.serving = other(srv); n.num = 1; n.server = n.right[n.serving]; n.first = false; ev = "sideout"; }
  if((n.us>=11 || n.them>=11) && Math.abs(n.us-n.them)>=2) n.done = true;
  return { st:n, ev:ev };
}

/* Stacking, for A (the Even player, who started on the right) and B (the Odd player). A wants to play the right side whenever the pair stacks.
   Only the server and the receiver have a set spot, so the other player may wait off the court beside them.
   every: stack on every rally, not only when serving. pre: where both line up. post: where both play. */
function stackPlan(s, every){
  var box = sideOf(s, "A"), odd = box === "left";
  var active = s.serving==="us" ? s.server : (box === sideOf(s, s.server) ? "A" : "B");
  var stack = odd && (s.serving==="us" || !!every);
  var pre = { A:box, B:odd ? "right" : "left" };
  if(stack) pre[partner[active]] = active==="A" ? "offLeft" : "offRight";
  var post = stack || !odd ? { A:"right", B:"left" } : { A:"left", B:"right" };
  return { active:active, odd:odd, stack:stack, pre:pre, post:post };
}

/* ---------- court ---------- */
var POS = { us:{right:[170,244],left:[70,244]}, them:{right:[70,78],left:[170,78]} };
function startMark(team, key, labelY, colour){
  var c = POS[team].right;
  return '<g class="start" data-start="'+team+'" style="opacity:0">'+
    '<circle cx="'+c[0]+'" cy="'+c[1]+'" r="22" fill="none" stroke="'+colour+'" stroke-width="2" stroke-dasharray="4 4"/>'+
    '<text x="'+c[0]+'" y="'+labelY+'" text-anchor="middle" class="side-tag" style="fill:'+colour+';opacity:1" data-i="'+key+'"></text></g>';
}
function ghostMark(team){
  return '<g class="ghost" data-ghost="'+team+'" style="opacity:0">'+["left","right"].map(function(side){
    var c = POS[team][side];
    return '<circle cx="'+c[0]+'" cy="'+c[1]+'" r="16" fill="rgba(255,255,255,.14)" stroke="#fff" stroke-width="2" stroke-dasharray="3 4"/>'+
      '<text x="'+c[0]+'" y="'+c[1]+'">?</text>';
  }).join("")+'</g>';
}
function player(p, fill){
  return '<g class="p" data-p="'+p+'"><circle r="16" fill="'+fill+'" stroke="#13261C"/><text fill="#13261C">'+p+'</text></g>';
}
/* The court itself: surface, kitchen, lines and net. */
var COURT_BASE =
  '<rect x="20" y="14" width="200" height="292" fill="var(--court)"/>'+
  '<rect x="20" y="130" width="200" height="60" fill="var(--kitchen)"/>'+
  '<g stroke="#fff" stroke-width="2" fill="none">'+
    '<rect x="20" y="14" width="200" height="292"/>'+
    '<line x1="20" y1="130" x2="220" y2="130"/><line x1="20" y1="190" x2="220" y2="190"/>'+
    '<line x1="120" y1="14" x2="120" y2="130"/><line x1="120" y1="190" x2="120" y2="306"/>'+
  '</g>'+
  '<line x1="10" y1="160" x2="230" y2="160" stroke="#fff" stroke-width="4"/>'+
  '<line x1="10" y1="160" x2="230" y2="160" stroke="#13261C" stroke-width="1.5" stroke-dasharray="3 3"/>';
var COURT =
  '<svg class="court" viewBox="0 0 240 320" role="img">'+
  '<rect width="240" height="320" rx="14" fill="var(--surround)"/>'+
  COURT_BASE+
  '<text class="side-tag" x="213" y="300" text-anchor="end" data-i="yourRight"></text>'+
  '<text class="side-tag" x="27" y="27" data-i="theirRight"></text>'+
  startMark("us", "aStart", 279, "var(--ball)") + startMark("them", "cStart", 49, "var(--them)")+
  ghostMark("us") + ghostMark("them")+
  '<line class="aim" stroke="var(--ball)" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 8" style="opacity:0"/>'+
  '<circle class="ring" r="21" fill="none" stroke="#fff" stroke-width="3" style="opacity:0"/>'+
  player("A","var(--ball)") + player("B","#fff") + player("C","var(--them)") + player("D","#fff")+
  '<circle class="ball" r="6" fill="var(--ball)" stroke="var(--ballEdge)" stroke-width="1.5"/>'+
  '</svg>';

function place(el, xy){ el.style.transform = "translate("+xy[0]+"px,"+xy[1]+"px)"; }
/* Puts the court into `box` and returns draw(state, opts).
   opts: hide "AB" (players to hide), ghost team (show "?" on both of its spots), ball false (no server),
         start team (always show where its starter began), mark player (ring), aim [from,to] (serve path). */
function mountCourt(box){
  box.innerHTML = COURT;
  var svg = box.querySelector("svg"), ball = svg.querySelector(".ball"), ring = svg.querySelector(".ring"), aim = svg.querySelector(".aim");
  function draw(s, o){
    o = o || {};
    var hide = o.hide || "", seen = [];
    ["A","B","C","D"].forEach(function(p){
      var el = svg.querySelector('[data-p="'+p+'"]'), gone = hide.indexOf(p) >= 0;
      place(el, POS[teamOf[p]][sideOf(s, p)]);
      el.style.opacity = gone ? 0 : 1;
      if(!gone) seen.push(t(sideOf(s, p)==="right" ? "isRight" : "isLeft", {p:p}));
    });
    var sp = POS[s.serving][sideOf(s, s.server)];
    place(ball, [sp[0]+24, sp[1] + (s.serving==="us" ? -10 : 10)]);
    ball.style.opacity = o.ball === false ? 0 : 1;
    if(o.ball !== false) seen.push(t("server")+": "+s.server);
    ["us","them"].forEach(function(team){
      var starter = team==="us" ? "A" : "C";
      var away = hide.indexOf(starter) < 0 && sideOf(s, starter)==="left";
      svg.querySelector('[data-start="'+team+'"]').style.opacity = (away || o.start===team) ? 1 : 0;
      svg.querySelector('[data-ghost="'+team+'"]').style.opacity = o.ghost===team ? 1 : 0;
    });
    if(o.mark) place(ring, POS[teamOf[o.mark]][sideOf(s, o.mark)]);
    ring.style.opacity = o.mark ? 1 : 0;
    if(o.aim){
      var a = POS[teamOf[o.aim[0]]][sideOf(s, o.aim[0])], b = POS[teamOf[o.aim[1]]][sideOf(s, o.aim[1])];
      aim.setAttribute("x1", a[0]); aim.setAttribute("y1", a[1]); aim.setAttribute("x2", b[0]); aim.setAttribute("y2", b[1]);
    }
    aim.style.opacity = o.aim ? 1 : 0;
    svg.setAttribute("aria-label", seen.join(". "));
  }
  return { draw:draw };
}

/* ---------- stacking court ----------
   The same court with room beside and behind it. A is the Even player and B the Odd player, in the colours of
   the even and odd score tags. Used by /stacking/ and /right/. */
var STACK_X = { left:70, right:170, offLeft:-14, offRight:254 }, SPOT_Y = 246;
var LOOK = { A:{fill:"var(--court)", edge:"#fff", ink:"#fff", name:"EVEN"}, B:{fill:"var(--ball)", edge:"#13261C", ink:"#13261C", name:"ODD"} };
function spotMark(side, key){
  var x = STACK_X[side], off = side.indexOf("off")===0, w = off ? 60 : 92, l = side==="offLeft" ? -44 : off ? 224 : x - 46;
  return '<g class="spot" data-spot="'+side+'" tabindex="0" role="button" data-ia="'+key+'">'+
    '<rect x="'+l+'" y="200" width="'+w+'" height="158" rx="8" fill="rgba(255,255,255,.12)"/>'+
    '<circle cx="'+x+'" cy="'+SPOT_Y+'" r="19" fill="rgba(255,255,255,.2)" stroke="#fff" stroke-width="2" stroke-dasharray="4 4"/>'+
    '<text x="'+x+'" y="'+(SPOT_Y+7)+'">?</text><text class="name" x="'+x+'" y="'+(SPOT_Y+38)+'" data-i="'+key+'"></text></g>';
}
/* A stacking player: the first letter of the name inside, the name below. */
function stackPlayer(p){
  var k = LOOK[p];
  return '<g class="p" data-p="'+p+'"><circle r="18" fill="'+k.fill+'" stroke="'+k.edge+'"/><text fill="'+k.ink+'" data-first="'+k.name+'"></text>'+
    '<text class="name" y="32" data-i="'+k.name+'"></text></g>';
}
var STACK_COURT =
  '<svg viewBox="-48 0 336 366" role="group">'+
  '<rect x="-48" width="336" height="366" rx="14" fill="var(--surround)"/>'+ COURT_BASE +
  '<circle cx="70" cy="40" r="14" fill="var(--them)" stroke="#13261C" stroke-width="2.5"/>'+
  '<circle cx="170" cy="40" r="14" fill="var(--them)" stroke="#13261C" stroke-width="2.5"/>'+
  '<text class="name" x="120" y="45" data-i="them"></text>'+
  '<g class="spots">'+ spotMark("offLeft", "spO") + spotMark("left", "spL") + spotMark("right", "spR") + spotMark("offRight", "spO") +'</g>'+
  '<circle class="from" r="18" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 4"/>'+
  '<g class="miss"><circle r="18" fill="none" stroke="#FF9C92" stroke-width="3" stroke-dasharray="4 4"/><path d="M-6 -6L6 6M6 -6L-6 6" stroke="#FF9C92" stroke-width="3" stroke-linecap="round"/></g>'+
  stackPlayer("B") + stackPlayer("A")+
  '<circle class="ball" r="6" fill="var(--ball)" stroke="#13261C" stroke-width="1.5"/>'+
  '</svg>';
/* Puts the court into `box`. onSpot(side) is called when a "?" spot is chosen. Returns svg and draw(state, plan, opts).
   opts: ask (hide the pair and show the spots), who (the player asked about, "A" unless given), slid (after the hit),
         guess (the spot chosen; crossed out if wrong), trail (once slid, mark where that player started). */
function mountStackCourt(box, onSpot){
  box.innerHTML = STACK_COURT;
  var svg = box.firstChild, ball = svg.querySelector(".ball"), miss = svg.querySelector(".miss"), from = svg.querySelector(".from");
  var pl = { A:svg.querySelector('[data-p="A"]'), B:svg.querySelector('[data-p="B"]') };
  each("#"+box.id+" .spot", function(g){
    var side = g.getAttribute("data-spot");
    g.onclick = function(){ onSpot(side); };
    g.onkeydown = function(e){ if(e.key==="Enter" || e.key===" "){ e.preventDefault(); onSpot(side); } };
  });
  function draw(s, p, o){
    o = o || {};
    var mine = s.serving==="us", ask = !!o.ask, slid = !!o.slid, who = o.who || "A";
    /* Before the hit: the server is behind the baseline, the receiver on it, the receiver's partner at the kitchen. */
    function yPre(q){ return mine ? 324 : (q===p.active ? 300 : 212); }
    /* While you choose, players vanish at once and move unseen. Fading and sliding would give the answer away. */
    pl.A.style.transition = pl.B.style.transition = ask ? "none" : "";
    ball.style.transition = ask && mine ? "none" : "";
    ["A","B"].forEach(function(q){
      place(pl[q], [STACK_X[slid ? p.post[q] : p.pre[q]], slid ? (mine ? 284 : 212) : yPre(q)]);
      pl[q].style.opacity = ask ? 0 : 1;
    });
    var wrong = !!o.guess && o.guess !== p.pre[who];
    if(wrong) place(miss, [STACK_X[o.guess], SPOT_Y]);
    miss.style.opacity = wrong ? 1 : 0;
    place(from, [STACK_X[p.pre[who]], yPre(who)]);
    from.style.opacity = o.trail && slid && p.pre[who] !== p.post[who] ? 1 : 0;
    svg.querySelector(".spots").style.display = ask ? "" : "none";
    /* The Even player only ever waits off the right side, the Odd player off the left. */
    svg.querySelector('[data-spot="offLeft"]').style.display = who==="B" ? "" : "none";
    svg.querySelector('[data-spot="offRight"]').style.display = who==="A" ? "" : "none";
    /* Serves go diagonally: from x to the mirror image of x. */
    var x = mine ? STACK_X[p.pre[p.active]] : (sideOf(s, s.server)==="right" ? 70 : 170);
    if(slid) place(ball, [240 - x, mine ? 70 : 262]);
    else place(ball, [x + (mine ? 24 : 20), mine ? 312 : 48]);
    ball.style.opacity = s.done || (ask && mine) ? 0 : 1;
    var at = { left:"spL", right:"spR", offLeft:"spO", offRight:"spO" }, w = slid ? p.post : p.pre;
    svg.setAttribute("aria-label", ask ? t(who==="A" ? "askE" : "askO") : t("pEven")+": "+t(at[w.A])+". "+t("pOdd")+": "+t(at[w.B])+".");
  }
  return { svg:svg, draw:draw };
}

/* ---------- stacking pictures ----------
   Half a court, seen from above, with the net at the top. */
var HALF = '<rect x="-48" y="150" width="336" height="212" fill="var(--surround)"/>' + COURT_BASE;
function bigPlayer(p, xy, faint){
  var k = LOOK[p];
  return '<g class="big" data-p="'+p+'" style="transform:translate('+xy[0]+'px,'+xy[1]+'px)'+(faint ? ';opacity:.6' : '')+'">'+
    '<circle r="28" fill="'+k.fill+'" stroke="'+k.edge+'" stroke-width="4"/><text y="10" fill="'+k.ink+'" data-first="'+k.name+'"></text></g>';
}
function arrow(a, b){
  var dx = b[0]-a[0], dy = b[1]-a[1], n = Math.sqrt(dx*dx+dy*dy), ux = dx/n, uy = dy/n;
  var s = [a[0]+ux*34, a[1]+uy*34];
  return '<path d="M'+s+'L'+b+'M'+[b[0]-ux*16-uy*13, b[1]-uy*16+ux*13]+'L'+b+'L'+[b[0]-ux*16+uy*13, b[1]-uy*16-ux*13]+
    '" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>';
}
/* Serve-only has four situations. With returns stacked too, serving and returning work the same way, so three are enough.
   A, B: where each lines up. toA, toB: where each goes after the hit. */
var SITUATIONS = [
  { odd:false, when:"rAny",  n:1, A:[170,290], B:[70,290] },
  { odd:true,  when:"rYou",  whenB:"rYouB",  n:2, both:true, A:[70,322],  B:[-14,322], toA:[170,262], toB:[74,246] },
  { odd:true,  when:"rMate", whenB:"rMateB", n:3, both:true, A:[254,322], B:[170,322], toA:[166,246], toB:[70,262] },
  { odd:true,  when:"rThem", n:4, serveOnly:true, A:[70,290], B:[170,290] }
];
/* Fills a list with the picture card. solo: only what the Even player does. */
function mountSituations(list, solo){
  list.innerHTML = SITUATIONS.map(function(c){
    var k = c.odd ? "odd" : "even", key = (solo ? "r" : "c") + c.n;
    return '<li'+(c.serveOnly ? ' data-serve-only' : '')+'><svg viewBox="-48 150 336 212" aria-hidden="true">'+HALF+
      bigPlayer("B", c.B, solo)+bigPlayer("A", c.A)+(c.toB && !solo ? arrow(c.B, c.toB) : "")+(c.toA ? arrow(c.A, c.toA) : "")+'</svg>'+
      '<div><p class="when"><span class="tag '+k+'" data-i="'+k+'"></span> <span data-off="'+c.when+'" data-on="'+(c.whenB || c.when)+'"></span></p>'+
      '<p class="do" data-off="'+key+'" data-on="'+key+(c.both ? "b" : "")+'"></p></div></li>';
  }).join("");
}
/* The even and odd explainer: tap the score up and the two players swap boxes. Returns render(), for language changes. */
function mountFlip(box){
  var n = 0;
  box.innerHTML = '<div class="flip-top"><div class="call-label"><b data-i="rScore"></b><br><span data-i="eTap"></span></div><div class="stepper">'+
    '<button type="button" aria-label="-">−</button><span class="num"></span><button type="button" class="primary" aria-label="+">+</button></div></div>'+
    '<svg viewBox="-48 150 336 182" aria-hidden="true">'+HALF+bigPlayer("B", [70,256])+bigPlayer("A", [170,256])+'</svg>'+
    '<p class="now" aria-live="polite"></p>';
  var b = box.querySelectorAll("button"), pl = { A:box.querySelector('[data-p="A"]'), B:box.querySelector('[data-p="B"]') };
  function render(){
    var odd = n % 2 === 1;
    box.querySelector(".num").textContent = n;
    place(pl.A, [odd ? 70 : 170, 256]); place(pl.B, [odd ? 170 : 70, 256]);
    box.querySelector(".now").innerHTML = '<span class="tag '+(odd ? "odd" : "even")+'">'+t(odd ? "odd" : "even")+"</span> "+t(odd ? "eNowO" : "eNowE", {n:n});
  }
  b[0].onclick = function(){ if(n > 0) n--; render(); };
  b[1].onclick = function(){ if(n < 21) n++; render(); };
  return render;
}
/* The clay video, right under the title. A still with a big play button shows at once. One tap anywhere on
   it swaps in the video and plays it there. The video file loads on that tap, not before.
   It always shows serve-only stacking, so its text changes with the switch. Put it in the page before initLang. */
function mountVideo(box){
  box.innerHTML = '<button type="button" class="still" data-ia="vGo"><img src="/media/clay-still.jpg" width="840" height="472" alt="" fetchpriority="high">'+
    '<span class="tip" data-i="vH"></span><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="30"/><path d="M25 18.5v27L47 32z"/></svg></button>'+
    '<video hidden muted playsinline preload="none" width="1080" height="1080" src="/media/serve-only-stacking.mp4" data-ia="vA"></video>'+
    '<p class="note" data-off="vD" data-on="vDb"></p>';
  var still = box.querySelector(".still"), v = box.querySelector("video");
  still.onclick = function(){
    v.poster = "/media/serve-only-stacking.jpg";
    still.hidden = true; v.hidden = false; v.controls = true; v.muted = true;
    var p = v.play(); if(p && p.catch) p.catch(function(){}); /* the controls are there if a browser says no */
    v.focus({ preventScroll:true });
    v.scrollIntoView({ block:"nearest" });
  };
}
/* What depends on the return-stacking switch: the switch itself, texts with data-off (serve-only) and data-on
   (returns too), and the situation that only exists in serve-only. */
function modeText(on){
  each("[data-off]", function(el){ el.textContent = t(el.getAttribute(on ? "data-on" : "data-off")); });
  each("[data-serve-only]", function(el){ el.hidden = on; });
  each('[role="switch"]', function(el){ el.setAttribute("aria-checked", on); });
}

return { t:t, initLang:initLang, partner:partner, teamOf:teamOf, other:other, fresh:fresh, copy:copy, sideOf:sideOf, callOf:callOf, step:step, stackPlan:stackPlan, courtBase:COURT_BASE, mountCourt:mountCourt, mountStackCourt:mountStackCourt, mountSituations:mountSituations, mountFlip:mountFlip, mountVideo:mountVideo, modeText:modeText };
})();
