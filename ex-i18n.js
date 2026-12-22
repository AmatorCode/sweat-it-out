// Nazwy i opisy ćwiczeń: id|nazwa|opis
const L = {
pl: `march|Marsz w miejscu|Unoś kolana do wysokości bioder i pracuj ramionami. Oddychaj spokojnie.
jacks|Pajacyki|Wyskocz do rozkroku, unosząc ręce nad głowę, i wróć. Ląduj miękko.
arms|Krążenia ramion|Zataczaj duże koła wyprostowanymi rękami, barki trzymaj nisko.
highknees|Bieg z wysokimi kolanami|Biegnij w miejscu na śródstopiu, kolana unoś na wysokość bioder.
kneepush|Pompki na kolanach|Trzymaj prostą linię od kolan do głowy. Opuść klatkę tuż nad podłogę.
pushup|Pompki|Ciało proste jak deska, łokcie około 45° od tułowia. Zejdź nisko i wypchnij.
diamond|Pompki diamentowe|Złącz dłonie pod klatką w kształt diamentu, łokcie prowadź przy ciele.
pike|Pompki szczupakowe|Biodra wysoko, głowa schodzi między dłonie. Pracują głównie barki.
archer|Pompki łucznicze|Szeroki podpór: zejdź na jedną rękę, druga zostaje prosta. Zmieniaj strony.
dips|Dipy na krześle|Dłonie na krawędzi stabilnego krzesła, opuszczaj biodra tuż przed nim.
handstand|Stanie na rękach|Pchaj podłogę, napnij brzuch i pośladki. Na początku ćwicz przy ścianie.
squat|Przysiady|Cofnij biodra i zejdź do ud równoległych. Kolana w linii stóp, pięty na ziemi.
jumpsquat|Przysiady z wyskokiem|Z przysiadu wyskocz dynamicznie w górę i wyląduj miękko na ugięte nogi.
lunge|Wykroki|Zrób krok i opuść tylne kolano tuż nad podłogę. Tułów prosto.
jumplunge|Wykroki z przeskokiem|Z wykroku wyskocz i zmień nogi w powietrzu. Kontroluj lądowanie.
cossack|Przysiad kozacki|Szeroki rozkrok: zejdź na jedną nogę, drugą trzymaj prostą.
pistol|Przysiad na jednej nodze|Zejdź na jednej nodze, drugą trzymaj prosto przed sobą. Schodź powoli.
calf|Wspięcia na palce|Wejdź wysoko na palce, zatrzymaj na sekundę i powoli opuść pięty.
bridge|Mostek biodrowy|Wypchnij biodra w górę i napnij pośladki. Nie wyginaj lędźwi.
bridge1|Mostek na jednej nodze|Jedna noga prosta w powietrzu, druga wypycha biodra. Miednica równo.
plank|Deska|Podpór na przedramionach, ciało w jednej linii. Napnij brzuch i pośladki.
sideplank|Deska boczna|Łokieć pod barkiem, biodra wysoko. W połowie czasu zmień stronę.
hollow|Łódeczka na plecach|Lędźwie wciśnij w podłogę, unieś barki i proste nogi. Trzymaj.
crunch|Brzuszki|Oderwij łopatki od podłogi, patrząc w górę. Nie ciągnij za kark.
legraise|Unoszenie nóg leżąc|Opuszczaj proste nogi powoli, lędźwie cały czas przy podłodze.
bicycle|Rowerek|Prowadź łokieć do przeciwnego kolana, drugą nogę prostuj nisko.
climber|Wspinaczka|W podporze przyciągaj kolana na zmianę do klatki. Biodra nisko.
taps|Dotknięcia barków|W podporze dotykaj dłonią przeciwnego barku, nie kołysz biodrami.
bear|Niedźwiedź|Klęk podparty z kolanami tuż nad podłogą. Plecy płasko, trzymaj napięcie.
lsit|L-sit|Na poręczach unieś proste nogi do poziomu. Barki w dół, łokcie proste.
superman|Superman|Leżąc na brzuchu, unieś jednocześnie ręce, klatkę i nogi.
birddog|Ptak-pies|W klęku podpartym wyprostuj przeciwną rękę i nogę. Biodra nieruchomo.
burpee|Burpee|Przysiad, podpór, powrót i wyskok w górę. Trzymaj równe tempo.
hang|Zwis na drążku|Zwisaj na prostych rękach, barki lekko ściągnij w dół.
row|Wiosłowanie pod drążkiem|Ciało proste pod niskim drążkiem, przyciągnij do niego klatkę.
chinup|Podciąganie podchwytem|Dłonie do siebie, ciągnij łokcie w dół aż broda minie drążek.
pullup|Podciąganie nachwytem|Dłonie od siebie, ściągnij łopatki i przyciągnij klatkę do drążka.
kneeraise|Unoszenie kolan w zwisie|W zwisie przyciągnij kolana do klatki bez bujania.
hanglegs|Unoszenie nóg w zwisie|Unieś proste nogi do poziomu lub wyżej, opuszczaj powoli.
fold|Skłon w przód|Zwieś tułów z bioder, rozluźnij kark. Kolana mogą być lekko ugięte.
cobra|Kobra|Leżąc na brzuchu, unieś klatkę na rękach i otwórz barki.
child|Pozycja dziecka|Usiądź na piętach, wyciągnij ręce przed siebie i oddychaj głęboko.
quad|Rozciąganie uda|Stojąc, przyciągnij piętę do pośladka. W połowie zmień nogę.
dbcurl|Uginanie z ciężarkami|Łokcie przy tułowiu, unieś ciężarki do barków i powoli opuść.
dbpress|Wyciskanie ciężarków nad głowę|Wypchnij ciężarki z barków w górę. Brzuch napięty, nie wyginaj lędźwi.
dblat|Unoszenie bokiem|Unieś lekko ugięte ręce na boki do wysokości barków, opuszczaj wolno.
dbrow|Wiosłowanie ciężarkami|Pochyl się z prostymi plecami i ciągnij łokcie w stronę bioder.
dbsquat|Przysiady z ciężarkami|Ciężarki przy bokach. Biodra w tył, pięty na ziemi, plecy proste.
dblunge|Wykroki z ciężarkami|Zrób krok, opuść tylne kolano tuż nad podłogę i wróć. Tułów prosto.
dbrdl|Martwy ciąg z ciężarkami|Cofaj biodra przy prostych plecach, ciężarki prowadź blisko nóg.
dbfloor|Wyciskanie ciężarków leżąc|Leżąc, wypchnij ciężarki nad klatkę. Łokcie około 45° od tułowia.
bbsquat|Przysiady z gryfem|Gryf na mięśniach karku, nie na szyi. Zejdź nisko z prostymi plecami.
bbdead|Martwy ciąg z gryfem|Gryf blisko goleni, plecy proste. Wstań, wypychając podłogę nogami.
bbrow|Wiosłowanie gryfem|W pochyleniu przyciągnij gryf do brzucha i ściągnij łopatki.
bbpress|Wyciskanie gryfu nad głowę|Wypchnij gryf z barków nad głowę, napnij brzuch i pośladki.
bbcurl|Uginanie z gryfem|Chwyt podchwytem, łokcie nieruchomo przy tułowiu. Bez bujania.
bbthrust|Thruster z gryfem|Z przysiadu wstań dynamicznie i jednym ruchem wypchnij gryf nad głowę.
bblunge|Wykroki z gryfem|Gryf na barkach. Krok w przód, tylne kolano nisko, tułów pionowo.
rope|Skakanka|Skacz nisko na śródstopiu, sznurem kręć z nadgarstków.
ropealt|Skakanka: bieg|Przeskakuj z nogi na nogę jak w lekkim biegu.
ropehigh|Skakanka: wysokie kolana|Przy każdym obrocie sznura unieś kolano na wysokość bioder.
ropeside|Skakanka: na boki|Skacz obunóż w lewo i w prawo, kolana lekko ugięte.
ropejack|Skakanka: pajacyk|Na zmianę ląduj z nogami szeroko i razem.
sneck|Rozciąganie szyi|Pochylaj głowę powoli do barku, raz w jedną, raz w drugą stronę.
sshoulder|Rozciąganie barku|Przyciągnij wyprostowaną rękę do klatki. W połowie zmień stronę.
stri|Rozciąganie tricepsa|Łokieć w górę, dłoń za kark, drugą ręką delikatnie ciągnij łokieć.
schest|Otwieranie klatki|Spleć dłonie za plecami, wypnij klatkę i unieś ręce.
sside|Skłon boczny|Ręka nad głową, pochyl się w bok bez skręcania tułowia.
scat|Koci grzbiet|W klęku podpartym na zmianę zaokrąglaj i wyginaj plecy z oddechem.
sdog|Pies z głową w dół|Biodra wysoko, pięty w stronę podłogi, plecy długie.
sbutter|Motylek|Usiądź, złącz stopy i pozwól kolanom opadać na boki.
sseat|Skłon w siadzie|Nogi proste, wydłuż plecy i sięgaj dłońmi w stronę stóp.
stwist|Skręt w siadzie|Stopa za prostą nogą, skręć tułów w stronę ugiętego kolana.
ship|Rozciąganie bioder|Klęk z jedną stopą z przodu. Przesuń biodra do przodu, tułów prosto.
scalf|Rozciąganie łydki|Tylna noga prosta, pięta na ziemi, ugnij przednie kolano.
sham|Rozciąganie tyłu uda|Pięta z przodu, noga prosta. Pochyl się z prostymi plecami.
sfig|Rozciąganie pośladka|Leżąc, oprzyj kostkę na kolanie i przyciągnij udo do siebie.
swide|Skłon w rozkroku|Szeroki rozkrok, opuść tułów między nogi i rozluźnij kark.`,
en: `march|March in place|Lift your knees to hip height and swing your arms. Breathe calmly.
jacks|Jumping jacks|Jump feet wide with arms overhead, then back. Land softly.
arms|Arm circles|Draw big circles with straight arms, shoulders kept low.
highknees|High knees|Run in place on the balls of your feet, knees to hip height.
kneepush|Knee push-ups|Straight line from knees to head. Lower your chest just above the floor.
pushup|Push-ups|Body straight as a board, elbows about 45° out. Go low, press up.
diamond|Diamond push-ups|Hands together under the chest in a diamond, elbows close to the body.
pike|Pike push-ups|Hips high, lower your head between your hands. Shoulders do the work.
archer|Archer push-ups|Wide hands: lower onto one arm while the other stays straight. Alternate.
dips|Chair dips|Hands on the edge of a stable chair, lower your hips just in front of it.
handstand|Handstand|Push the floor away, brace abs and glutes. Start out against a wall.
squat|Squats|Hips back, thighs down to parallel. Knees track over toes, heels down.
jumpsquat|Jump squats|Explode up from a squat and land softly on bent legs.
lunge|Lunges|Step and lower the back knee just above the floor. Torso upright.
jumplunge|Jumping lunges|Jump out of a lunge and switch legs in the air. Control the landing.
cossack|Cossack squat|Wide stance: sink onto one leg and keep the other straight.
pistol|Pistol squat|Squat on one leg with the other straight in front. Go down slowly.
calf|Calf raises|Rise high onto your toes, hold a second, lower your heels slowly.
bridge|Glute bridge|Drive your hips up and squeeze your glutes. Don't arch the lower back.
bridge1|Single-leg bridge|One leg straight in the air, the other drives the hips. Keep them level.
plank|Plank|On your forearms, body in one line. Brace abs and glutes.
sideplank|Side plank|Elbow under shoulder, hips high. Switch sides at half time.
hollow|Hollow hold|Press the lower back down, lift shoulders and straight legs. Hold.
crunch|Crunches|Peel your shoulder blades off the floor, eyes up. Don't pull your neck.
legraise|Lying leg raises|Lower straight legs slowly, lower back pressed to the floor.
bicycle|Bicycle crunches|Bring elbow to opposite knee while the other leg extends low.
climber|Mountain climbers|In a plank, drive your knees to your chest in turn. Hips low.
taps|Shoulder taps|In a plank, tap the opposite shoulder without rocking your hips.
bear|Bear hold|On all fours with knees just off the floor. Flat back, stay tight.
lsit|L-sit|On bars, lift straight legs to horizontal. Shoulders down, elbows locked.
superman|Superman|Lying on your front, lift arms, chest and legs together.
birddog|Bird dog|On all fours, extend the opposite arm and leg. Keep hips still.
burpee|Burpees|Squat, plank, back in and jump up. Keep a steady pace.
hang|Dead hang|Hang with straight arms, shoulders drawn slightly down.
row|Bodyweight row|Body straight under a low bar, pull your chest to it.
chinup|Chin-ups|Palms facing you, drive elbows down until your chin clears the bar.
pullup|Pull-ups|Palms away, set your shoulder blades and pull your chest to the bar.
kneeraise|Hanging knee raises|Hanging, bring your knees to your chest without swinging.
hanglegs|Hanging leg raises|Raise straight legs to horizontal or higher, lower slowly.
fold|Forward fold|Hang your torso from the hips and relax your neck. Knees may bend.
cobra|Cobra stretch|Lying on your front, press your chest up and open your shoulders.
child|Child's pose|Sit back on your heels, reach your arms forward, breathe deeply.
quad|Quad stretch|Standing, pull your heel to your glutes. Switch legs at half time.
dbcurl|Dumbbell curls|Elbows by your sides, lift the dumbbells to your shoulders, lower slowly.
dbpress|Dumbbell shoulder press|Press the dumbbells up from your shoulders. Brace, don't arch your back.
dblat|Lateral raises|Raise slightly bent arms out to shoulder height, lower slowly.
dbrow|Dumbbell rows|Lean forward with a flat back and pull your elbows towards your hips.
dbsquat|Dumbbell squats|Dumbbells at your sides. Hips back, heels down, back straight.
dblunge|Dumbbell lunges|Step, lower the back knee just above the floor and return. Torso upright.
dbrdl|Dumbbell deadlifts|Push your hips back with a flat back, dumbbells close to your legs.
dbfloor|Dumbbell floor press|Lying down, press the dumbbells above your chest. Elbows about 45° out.
bbsquat|Barbell squats|Bar on your upper back, not your neck. Go low with a straight back.
bbdead|Barbell deadlifts|Bar close to your shins, back flat. Stand by pushing the floor away.
bbrow|Barbell rows|Leaning forward, pull the bar to your belly and squeeze your shoulder blades.
bbpress|Barbell overhead press|Press the bar from your shoulders overhead, abs and glutes tight.
bbcurl|Barbell curls|Underhand grip, elbows still at your sides. No swinging.
bbthrust|Barbell thrusters|Drive up from a squat and press the bar overhead in one move.
bblunge|Barbell lunges|Bar on your shoulders. Step forward, back knee low, torso upright.
rope|Jump rope|Small jumps on the balls of your feet, turn the rope from your wrists.
ropealt|Jump rope: running step|Hop from one foot to the other as in a light run.
ropehigh|Jump rope: high knees|Lift one knee to hip height with every turn of the rope.
ropeside|Jump rope: side to side|Jump left and right with both feet, knees soft.
ropejack|Jump rope: jacks|Land with your feet wide, then together, in turn.
sneck|Neck stretch|Tilt your head slowly towards one shoulder, then the other.
sshoulder|Shoulder stretch|Pull a straight arm across your chest. Switch sides at half time.
stri|Triceps stretch|Elbow up, hand behind your neck, gently pull the elbow with the other hand.
schest|Chest opener|Clasp your hands behind you, lift your chest and raise your arms.
sside|Side bend|Arm overhead, lean to the side without twisting your torso.
scat|Cat-cow|On all fours, round and arch your back in turn with your breath.
sdog|Downward dog|Hips high, heels towards the floor, back long.
sbutter|Butterfly|Sit, bring your feet together and let your knees fall open.
sseat|Seated forward fold|Legs straight, lengthen your back and reach for your feet.
stwist|Seated twist|Foot over the straight leg, turn your torso towards the bent knee.
ship|Hip flexor stretch|Kneel with one foot in front. Move your hips forward, torso upright.
scalf|Calf stretch|Back leg straight, heel down, bend the front knee.
sham|Hamstring stretch|Heel in front, leg straight. Lean forward with a flat back.
sfig|Glute stretch|Lying down, rest your ankle on your knee and pull the thigh in.
swide|Wide-leg fold|Wide stance, lower your torso between your legs, relax your neck.`,
de: `march|Marschieren am Platz|Knie bis auf Hüfthöhe heben, Arme mitschwingen. Ruhig atmen.
jacks|Hampelmänner|In die Grätsche springen, Arme über den Kopf, zurück. Weich landen.
arms|Armkreisen|Große Kreise mit gestreckten Armen, Schultern tief halten.
highknees|Kniehebelauf|Auf dem Vorfuß am Platz laufen, Knie auf Hüfthöhe.
kneepush|Knieliegestütze|Gerade Linie von Knien bis Kopf. Brust bis knapp über den Boden senken.
pushup|Liegestütze|Körper gerade wie ein Brett, Ellbogen etwa 45°. Tief gehen, hochdrücken.
diamond|Diamant-Liegestütze|Hände unter der Brust zur Raute, Ellbogen eng am Körper.
pike|Pike-Liegestütze|Hüfte hoch, Kopf zwischen die Hände senken. Die Schultern arbeiten.
archer|Bogenschützen-Liegestütze|Weiter Stütz: auf einen Arm senken, der andere bleibt gestreckt. Wechseln.
dips|Dips am Stuhl|Hände an die Kante eines stabilen Stuhls, Hüfte dicht davor senken.
handstand|Handstand|Boden wegdrücken, Bauch und Po anspannen. Anfangs an der Wand üben.
squat|Kniebeugen|Hüfte zurück, bis Oberschenkel parallel sind. Knie über den Füßen, Fersen am Boden.
jumpsquat|Sprungkniebeugen|Aus der Hocke explosiv hochspringen und weich landen.
lunge|Ausfallschritte|Schritt machen, hinteres Knie knapp über den Boden senken. Oberkörper aufrecht.
jumplunge|Gesprungene Ausfallschritte|Aus dem Ausfallschritt springen und die Beine in der Luft wechseln.
cossack|Kosaken-Kniebeuge|Breiter Stand: auf ein Bein absenken, das andere bleibt gestreckt.
pistol|Einbeinige Kniebeuge|Auf einem Bein absenken, das andere gestreckt nach vorn. Langsam.
calf|Wadenheben|Hoch auf die Zehen, eine Sekunde halten, Fersen langsam senken.
bridge|Hüftbrücke|Hüfte hochdrücken und Po anspannen. Kein Hohlkreuz.
bridge1|Einbeinige Brücke|Ein Bein gestreckt in der Luft, das andere drückt. Becken gerade.
plank|Unterarmstütz|Auf den Unterarmen, Körper in einer Linie. Bauch und Po fest.
sideplank|Seitstütz|Ellbogen unter der Schulter, Hüfte hoch. Zur Halbzeit Seite wechseln.
hollow|Hollow Hold|Lendenwirbelsäule an den Boden, Schultern und gestreckte Beine heben.
crunch|Crunches|Schulterblätter vom Boden lösen, Blick nach oben. Nicht am Nacken ziehen.
legraise|Beinheben im Liegen|Gestreckte Beine langsam senken, unterer Rücken bleibt am Boden.
bicycle|Fahrrad-Crunches|Ellbogen zum gegenüberliegenden Knie, anderes Bein tief strecken.
climber|Bergsteiger|Im Stütz die Knie abwechselnd zur Brust ziehen. Hüfte tief.
taps|Schultertippen|Im Stütz die gegenüberliegende Schulter antippen, Hüfte ruhig halten.
bear|Bärenstand|Vierfüßlerstand, Knie knapp über dem Boden. Rücken flach, Spannung halten.
lsit|L-Sitz|An Barren die gestreckten Beine waagerecht halten. Schultern tief, Arme gestreckt.
superman|Superman|In Bauchlage Arme, Brust und Beine gleichzeitig heben.
birddog|Vogelhund|Im Vierfüßlerstand Arm und Gegenbein strecken. Hüfte ruhig halten.
burpee|Burpees|Hocke, Stütz, zurück und hochspringen. Gleichmäßiges Tempo.
hang|Aushängen|Mit gestreckten Armen hängen, Schultern leicht nach unten ziehen.
row|Rudern an der Stange|Körper gerade unter der tiefen Stange, Brust zur Stange ziehen.
chinup|Klimmzüge im Untergriff|Handflächen zu dir, Ellbogen nach unten, bis das Kinn über der Stange ist.
pullup|Klimmzüge im Obergriff|Handflächen weg, Schulterblätter setzen und Brust zur Stange ziehen.
kneeraise|Knieheben im Hang|Im Hang die Knie ohne Schwung zur Brust ziehen.
hanglegs|Beinheben im Hang|Gestreckte Beine bis zur Waagerechten oder höher, langsam senken.
fold|Vorbeuge|Oberkörper aus der Hüfte hängen lassen, Nacken locker. Knie dürfen beugen.
cobra|Kobra|In Bauchlage die Brust mit den Armen heben, Schultern öffnen.
child|Kindhaltung|Auf die Fersen setzen, Arme nach vorn strecken, tief atmen.
quad|Oberschenkeldehnung|Im Stand die Ferse zum Po ziehen. Zur Halbzeit Bein wechseln.
dbcurl|Bizepscurls mit Kurzhanteln|Ellbogen am Körper, Hanteln zu den Schultern heben, langsam senken.
dbpress|Schulterdrücken mit Kurzhanteln|Hanteln von den Schultern hochdrücken. Bauch fest, kein Hohlkreuz.
dblat|Seitheben|Leicht gebeugte Arme seitlich bis Schulterhöhe heben, langsam senken.
dbrow|Rudern mit Kurzhanteln|Mit geradem Rücken vorbeugen und die Ellbogen zur Hüfte ziehen.
dbsquat|Kniebeugen mit Kurzhanteln|Hanteln seitlich. Hüfte zurück, Fersen am Boden, Rücken gerade.
dblunge|Ausfallschritte mit Kurzhanteln|Schritt, hinteres Knie knapp über den Boden, zurück. Oberkörper aufrecht.
dbrdl|Kreuzheben mit Kurzhanteln|Hüfte bei geradem Rücken zurückschieben, Hanteln nah an den Beinen.
dbfloor|Bodendrücken mit Kurzhanteln|Im Liegen Hanteln über die Brust drücken. Ellbogen etwa 45°.
bbsquat|Kniebeugen mit Langhantel|Stange auf dem oberen Rücken, nicht am Hals. Tief mit geradem Rücken.
bbdead|Kreuzheben mit Langhantel|Stange nah am Schienbein, Rücken gerade. Den Boden wegdrücken.
bbrow|Rudern mit Langhantel|Vorgebeugt die Stange zum Bauch ziehen, Schulterblätter zusammen.
bbpress|Überkopfdrücken mit Langhantel|Stange von den Schultern über den Kopf drücken, Bauch und Po fest.
bbcurl|Bizepscurls mit Langhantel|Untergriff, Ellbogen ruhig am Körper. Ohne Schwung.
bbthrust|Thruster mit Langhantel|Aus der Hocke hochkommen und die Stange in einem Zug über den Kopf drücken.
bblunge|Ausfallschritte mit Langhantel|Stange auf den Schultern. Schritt vor, hinteres Knie tief, aufrecht.
rope|Seilspringen|Kleine Sprünge auf dem Vorfuß, das Seil aus den Handgelenken drehen.
ropealt|Seilspringen: Laufschritt|Von einem Fuß auf den anderen springen wie beim lockeren Laufen.
ropehigh|Seilspringen: hohe Knie|Bei jeder Seildrehung ein Knie auf Hüfthöhe heben.
ropeside|Seilspringen: seitlich|Beidbeinig nach links und rechts springen, Knie weich.
ropejack|Seilspringen: Hampelmann|Abwechselnd breit und geschlossen landen.
sneck|Nackendehnung|Neige den Kopf langsam zu einer Schulter, dann zur anderen.
sshoulder|Schulterdehnung|Gestreckten Arm vor die Brust ziehen. Zur Halbzeit wechseln.
stri|Trizepsdehnung|Ellbogen hoch, Hand in den Nacken, mit der anderen sanft ziehen.
schest|Brustöffner|Hände hinter dem Rücken verschränken, Brust heben, Arme anheben.
sside|Seitbeuge|Arm über den Kopf, zur Seite neigen, ohne den Rumpf zu drehen.
scat|Katze-Kuh|Im Vierfüßlerstand mit dem Atem den Rücken runden und strecken.
sdog|Herabschauender Hund|Hüfte hoch, Fersen Richtung Boden, Rücken lang.
sbutter|Schmetterling|Im Sitzen Füße zusammen, Knie zur Seite sinken lassen.
sseat|Vorbeuge im Sitzen|Beine gestreckt, Rücken lang, Hände Richtung Füße.
stwist|Drehsitz|Fuß über das gestreckte Bein, Rumpf zum gebeugten Knie drehen.
ship|Hüftbeugerdehnung|Knien, ein Fuß vorn. Hüfte nach vorn schieben, Oberkörper aufrecht.
scalf|Wadendehnung|Hinteres Bein gestreckt, Ferse am Boden, vorderes Knie beugen.
sham|Beinrückseite dehnen|Ferse vorn, Bein gestreckt. Mit geradem Rücken vorbeugen.
sfig|Gesäßdehnung|Im Liegen Knöchel aufs Knie legen und den Oberschenkel heranziehen.
swide|Grätsch-Vorbeuge|Breiter Stand, Oberkörper zwischen die Beine senken, Nacken locker.`,
es: `march|Marcha en el sitio|Sube las rodillas a la altura de la cadera y mueve los brazos. Respira tranquilo.
jacks|Saltos de tijera|Salta abriendo piernas y brazos, y vuelve. Aterriza suave.
arms|Círculos de brazos|Haz círculos grandes con los brazos rectos y los hombros bajos.
highknees|Rodillas altas|Corre en el sitio de puntillas, rodillas a la altura de la cadera.
kneepush|Flexiones de rodillas|Línea recta de rodillas a cabeza. Baja el pecho casi hasta el suelo.
pushup|Flexiones|Cuerpo recto como una tabla, codos a unos 45°. Baja y empuja.
diamond|Flexiones diamante|Manos juntas bajo el pecho en forma de rombo, codos pegados.
pike|Flexiones en pica|Cadera alta, baja la cabeza entre las manos. Trabajan los hombros.
archer|Flexiones de arquero|Manos anchas: baja sobre un brazo y mantén el otro recto. Alterna.
dips|Fondos en silla|Manos en el borde de una silla estable, baja la cadera justo delante.
handstand|Pino|Empuja el suelo, aprieta abdomen y glúteos. Empieza junto a una pared.
squat|Sentadillas|Cadera atrás hasta muslos paralelos. Rodillas en línea con los pies, talones abajo.
jumpsquat|Sentadillas con salto|Salta con fuerza desde la sentadilla y aterriza suave.
lunge|Zancadas|Da un paso y baja la rodilla trasera casi al suelo. Torso recto.
jumplunge|Zancadas con salto|Salta desde la zancada y cambia de pierna en el aire.
cossack|Sentadilla cosaca|Piernas anchas: baja sobre una y mantén la otra recta.
pistol|Sentadilla a una pierna|Baja con una pierna y la otra recta delante. Despacio.
calf|Elevación de talones|Sube alto de puntillas, aguanta un segundo y baja despacio.
bridge|Puente de glúteos|Empuja la cadera arriba y aprieta los glúteos. No arquees la zona lumbar.
bridge1|Puente a una pierna|Una pierna recta en el aire, la otra empuja. Pelvis nivelada.
plank|Plancha|Sobre los antebrazos, cuerpo en línea. Abdomen y glúteos firmes.
sideplank|Plancha lateral|Codo bajo el hombro, cadera alta. Cambia de lado a mitad de tiempo.
hollow|Hollow|Lumbares contra el suelo, eleva hombros y piernas rectas. Aguanta.
crunch|Abdominales|Despega los omóplatos mirando arriba. No tires del cuello.
legraise|Elevación de piernas|Baja las piernas rectas despacio, lumbares pegadas al suelo.
bicycle|Bicicleta|Lleva el codo a la rodilla contraria y estira la otra pierna.
climber|Escaladores|En plancha, lleva las rodillas al pecho por turnos. Cadera baja.
taps|Toques de hombro|En plancha, toca el hombro contrario sin mover la cadera.
bear|Posición de oso|A cuatro patas con las rodillas apenas elevadas. Espalda plana.
lsit|L-sit|En paralelas, piernas rectas en horizontal. Hombros abajo, codos rectos.
superman|Superman|Boca abajo, eleva a la vez brazos, pecho y piernas.
birddog|Perro-pájaro|A cuatro patas, estira brazo y pierna contrarios. Cadera quieta.
burpee|Burpees|Sentadilla, plancha, vuelve y salta. Ritmo constante.
hang|Colgarse de la barra|Cuélgate con brazos rectos y hombros ligeramente abajo.
row|Remo invertido|Cuerpo recto bajo una barra baja, lleva el pecho a la barra.
chinup|Dominadas supinas|Palmas hacia ti, codos abajo hasta pasar la barbilla de la barra.
pullup|Dominadas pronas|Palmas hacia fuera, junta omóplatos y lleva el pecho a la barra.
kneeraise|Rodillas al pecho colgado|Colgado, sube las rodillas al pecho sin balanceo.
hanglegs|Elevación de piernas colgado|Sube las piernas rectas a la horizontal o más, baja despacio.
fold|Flexión hacia delante|Deja caer el torso desde la cadera y relaja el cuello.
cobra|Cobra|Boca abajo, eleva el pecho con los brazos y abre los hombros.
child|Postura del niño|Siéntate sobre los talones, brazos al frente y respira hondo.
quad|Estiramiento de cuádriceps|De pie, lleva el talón al glúteo. Cambia a mitad de tiempo.
dbcurl|Curl con mancuernas|Codos pegados al cuerpo, sube las mancuernas a los hombros y baja despacio.
dbpress|Press de hombros con mancuernas|Empuja las mancuernas hacia arriba. Abdomen firme, sin arquear la espalda.
dblat|Elevaciones laterales|Sube los brazos algo flexionados hasta los hombros y baja despacio.
dbrow|Remo con mancuernas|Inclínate con la espalda recta y lleva los codos hacia la cadera.
dbsquat|Sentadillas con mancuernas|Mancuernas a los lados. Cadera atrás, talones abajo, espalda recta.
dblunge|Zancadas con mancuernas|Da un paso, baja la rodilla trasera casi al suelo y vuelve. Torso recto.
dbrdl|Peso muerto con mancuernas|Lleva la cadera atrás con la espalda recta, mancuernas cerca de las piernas.
dbfloor|Press en el suelo con mancuernas|Tumbado, empuja las mancuernas sobre el pecho. Codos a unos 45°.
bbsquat|Sentadillas con barra|Barra en la parte alta de la espalda, no en el cuello. Baja con la espalda recta.
bbdead|Peso muerto con barra|Barra cerca de las espinillas, espalda recta. Sube empujando el suelo.
bbrow|Remo con barra|Inclinado, lleva la barra al abdomen y junta los omóplatos.
bbpress|Press militar con barra|Empuja la barra desde los hombros por encima de la cabeza, abdomen firme.
bbcurl|Curl con barra|Agarre supino, codos quietos junto al cuerpo. Sin balanceo.
bbthrust|Thrusters con barra|Sube de la sentadilla y empuja la barra arriba en un solo gesto.
bblunge|Zancadas con barra|Barra en los hombros. Paso adelante, rodilla trasera baja, torso recto.
rope|Saltar a la comba|Saltos bajos de puntillas, gira la cuerda con las muñecas.
ropealt|Comba: carrera|Salta de un pie al otro como en una carrera suave.
ropehigh|Comba: rodillas altas|Sube una rodilla a la altura de la cadera en cada vuelta.
ropeside|Comba: lateral|Salta con los dos pies a izquierda y derecha, rodillas suaves.
ropejack|Comba: tijera|Aterriza con los pies separados y juntos, alternando.
sneck|Estiramiento de cuello|Inclina la cabeza despacio hacia un hombro y luego hacia el otro.
sshoulder|Estiramiento de hombro|Lleva el brazo recto hacia el pecho. Cambia a mitad de tiempo.
stri|Estiramiento de tríceps|Codo arriba, mano tras la nuca, tira suavemente con la otra mano.
schest|Apertura de pecho|Entrelaza las manos atrás, abre el pecho y sube los brazos.
sside|Inclinación lateral|Brazo sobre la cabeza, inclínate de lado sin girar el torso.
scat|Gato-vaca|A cuatro patas, redondea y arquea la espalda con la respiración.
sdog|Perro boca abajo|Cadera alta, talones hacia el suelo, espalda larga.
sbutter|Mariposa|Sentado, junta los pies y deja caer las rodillas.
sseat|Flexión sentado|Piernas rectas, alarga la espalda y lleva las manos a los pies.
stwist|Torsión sentado|Pie al otro lado de la pierna recta, gira hacia la rodilla doblada.
ship|Flexor de cadera|De rodillas con un pie delante. Lleva la cadera adelante, torso recto.
scalf|Estiramiento de gemelos|Pierna trasera recta, talón abajo, dobla la rodilla delantera.
sham|Estiramiento de isquios|Talón delante, pierna recta. Inclínate con la espalda recta.
sfig|Estiramiento de glúteo|Tumbado, apoya el tobillo en la rodilla y acerca el muslo.
swide|Flexión con piernas abiertas|Piernas anchas, baja el torso entre ellas y relaja el cuello.`,
fr: `march|Marche sur place|Montez les genoux à hauteur de hanches, balancez les bras. Respirez calmement.
jacks|Jumping jacks|Sautez jambes écartées, bras au-dessus de la tête, puis revenez en douceur.
arms|Cercles de bras|Grands cercles bras tendus, épaules basses.
highknees|Montées de genoux|Courez sur place sur l'avant du pied, genoux à hauteur de hanches.
kneepush|Pompes sur les genoux|Ligne droite des genoux à la tête. Descendez la poitrine près du sol.
pushup|Pompes|Corps droit comme une planche, coudes à environ 45°. Descendez, poussez.
diamond|Pompes diamant|Mains jointes en losange sous la poitrine, coudes près du corps.
pike|Pompes piquées|Hanches hautes, tête entre les mains. Les épaules travaillent.
archer|Pompes archer|Mains larges : descendez sur un bras, l'autre reste tendu. Alternez.
dips|Dips sur chaise|Mains au bord d'une chaise stable, descendez les hanches juste devant.
handstand|Équilibre sur les mains|Poussez le sol, gainez abdos et fessiers. Commencez contre un mur.
squat|Squats|Hanches en arrière, cuisses parallèles. Genoux dans l'axe, talons au sol.
jumpsquat|Squats sautés|Sautez depuis le squat et réceptionnez-vous en souplesse.
lunge|Fentes|Faites un pas et descendez le genou arrière près du sol. Buste droit.
jumplunge|Fentes sautées|Sautez depuis la fente et changez de jambe en l'air.
cossack|Squat cosaque|Jambes larges : descendez sur l'une, l'autre reste tendue.
pistol|Squat sur une jambe|Descendez sur une jambe, l'autre tendue devant. Lentement.
calf|Montées sur pointes|Montez haut sur la pointe, tenez une seconde, redescendez lentement.
bridge|Pont fessier|Poussez les hanches et contractez les fessiers. Ne cambrez pas.
bridge1|Pont sur une jambe|Une jambe tendue en l'air, l'autre pousse. Bassin horizontal.
plank|Planche|Sur les avant-bras, corps aligné. Abdos et fessiers contractés.
sideplank|Planche latérale|Coude sous l'épaule, hanches hautes. Changez de côté à mi-temps.
hollow|Hollow hold|Lombaires au sol, levez épaules et jambes tendues. Tenez.
crunch|Crunchs|Décollez les omoplates, regard vers le haut. Ne tirez pas sur la nuque.
legraise|Relevés de jambes|Descendez lentement les jambes tendues, lombaires plaquées au sol.
bicycle|Crunch vélo|Coude vers le genou opposé, l'autre jambe s'allonge.
climber|Mountain climbers|En planche, ramenez les genoux à la poitrine en alternance. Hanches basses.
taps|Touches d'épaules|En planche, touchez l'épaule opposée sans bouger les hanches.
bear|Position de l'ours|À quatre pattes, genoux juste au-dessus du sol. Dos plat.
lsit|L-sit|Sur barres, jambes tendues à l'horizontale. Épaules basses, coudes tendus.
superman|Superman|Sur le ventre, levez ensemble bras, poitrine et jambes.
birddog|Bird dog|À quatre pattes, tendez bras et jambe opposés. Hanches immobiles.
burpee|Burpees|Squat, planche, retour et saut. Gardez un rythme régulier.
hang|Suspension à la barre|Suspendez-vous bras tendus, épaules légèrement abaissées.
row|Tirage horizontal|Corps droit sous une barre basse, tirez la poitrine vers elle.
chinup|Tractions supination|Paumes vers vous, coudes vers le bas jusqu'au menton au-dessus de la barre.
pullup|Tractions pronation|Paumes vers l'avant, serrez les omoplates et tirez la poitrine à la barre.
kneeraise|Relevés de genoux suspendu|Suspendu, montez les genoux à la poitrine sans élan.
hanglegs|Relevés de jambes suspendu|Montez les jambes tendues à l'horizontale ou plus, redescendez lentement.
fold|Flexion avant|Laissez pendre le buste depuis les hanches, nuque relâchée.
cobra|Cobra|Sur le ventre, levez la poitrine avec les bras, ouvrez les épaules.
child|Posture de l'enfant|Assis sur les talons, bras devant, respirez profondément.
quad|Étirement du quadriceps|Debout, talon vers la fesse. Changez de jambe à mi-temps.
dbcurl|Curl haltères|Coudes près du corps, monte les haltères aux épaules, redescends lentement.
dbpress|Développé épaules haltères|Pousse les haltères vers le haut. Abdos serrés, sans cambrer.
dblat|Élévations latérales|Monte les bras légèrement fléchis à hauteur d'épaules, redescends lentement.
dbrow|Rowing haltères|Penché, dos plat, tire les coudes vers les hanches.
dbsquat|Squats avec haltères|Haltères le long du corps. Hanches en arrière, talons au sol, dos droit.
dblunge|Fentes avec haltères|Fais un pas, genou arrière près du sol, puis reviens. Buste droit.
dbrdl|Soulevé de terre haltères|Recule les hanches, dos plat, haltères près des jambes.
dbfloor|Développé au sol haltères|Allongé, pousse les haltères au-dessus de la poitrine. Coudes à 45°.
bbsquat|Squats à la barre|Barre sur le haut du dos, pas sur la nuque. Descends dos droit.
bbdead|Soulevé de terre à la barre|Barre près des tibias, dos plat. Monte en poussant le sol.
bbrow|Rowing à la barre|Penché, tire la barre vers le ventre et serre les omoplates.
bbpress|Développé militaire|Pousse la barre des épaules au-dessus de la tête, abdos et fessiers serrés.
bbcurl|Curl à la barre|Prise supination, coudes fixes près du corps. Sans élan.
bbthrust|Thrusters à la barre|Remonte du squat et pousse la barre au-dessus de la tête d'un seul geste.
bblunge|Fentes à la barre|Barre sur les épaules. Pas en avant, genou arrière bas, buste droit.
rope|Corde à sauter|Petits sauts sur l'avant du pied, tourne la corde avec les poignets.
ropealt|Corde : foulée|Saute d'un pied sur l'autre comme en petite course.
ropehigh|Corde : genoux hauts|Monte un genou à hauteur de hanche à chaque tour.
ropeside|Corde : côté à côté|Saute pieds joints à gauche et à droite, genoux souples.
ropejack|Corde : jumping jack|Atterris pieds écartés puis joints, en alternance.
sneck|Étirement du cou|Incline lentement la tête vers une épaule, puis vers l'autre.
sshoulder|Étirement de l'épaule|Ramène le bras tendu contre la poitrine. Change à mi-temps.
stri|Étirement du triceps|Coude en haut, main derrière la nuque, tire doucement avec l'autre main.
schest|Ouverture de poitrine|Mains jointes dans le dos, ouvre la poitrine et lève les bras.
sside|Inclinaison latérale|Bras au-dessus de la tête, penche-toi sur le côté sans tourner.
scat|Chat-vache|À quatre pattes, arrondis puis creuse le dos au rythme du souffle.
sdog|Chien tête en bas|Hanches hautes, talons vers le sol, dos long.
sbutter|Papillon|Assis, joins les pieds et laisse descendre les genoux.
sseat|Flexion assise|Jambes tendues, allonge le dos, mains vers les pieds.
stwist|Torsion assise|Pied par-dessus la jambe tendue, tourne vers le genou plié.
ship|Fléchisseurs de hanche|À genoux, un pied devant. Avance les hanches, buste droit.
scalf|Étirement du mollet|Jambe arrière tendue, talon au sol, plie le genou avant.
sham|Étirement des ischios|Talon devant, jambe tendue. Penche-toi dos plat.
sfig|Étirement du fessier|Allongé, cheville sur le genou, ramène la cuisse vers toi.
swide|Flexion jambes écartées|Jambes larges, descends le buste entre elles, nuque relâchée.`,
it: `march|Marcia sul posto|Solleva le ginocchia all'altezza dei fianchi e muovi le braccia. Respira con calma.
jacks|Jumping jack|Salta a gambe larghe con le braccia in alto, poi torna. Atterra morbido.
arms|Cerchi con le braccia|Cerchi ampi a braccia tese, spalle basse.
highknees|Ginocchia alte|Corri sul posto sugli avampiedi, ginocchia all'altezza dei fianchi.
kneepush|Piegamenti sulle ginocchia|Linea dritta dalle ginocchia alla testa. Petto quasi a terra.
pushup|Piegamenti|Corpo dritto come un'asse, gomiti a circa 45°. Scendi e spingi.
diamond|Piegamenti a diamante|Mani unite a rombo sotto il petto, gomiti vicini al corpo.
pike|Piegamenti pike|Fianchi alti, testa tra le mani. Lavorano le spalle.
archer|Piegamenti dell'arciere|Mani larghe: scendi su un braccio, l'altro resta teso. Alterna.
dips|Dip alla sedia|Mani sul bordo di una sedia stabile, abbassa i fianchi subito davanti.
handstand|Verticale|Spingi il pavimento, contrai addome e glutei. Inizia contro un muro.
squat|Squat|Fianchi indietro fino a cosce parallele. Ginocchia in linea, talloni a terra.
jumpsquat|Squat con salto|Salta con forza dallo squat e atterra morbido.
lunge|Affondi|Fai un passo e porta il ginocchio dietro quasi a terra. Busto dritto.
jumplunge|Affondi con salto|Salta dall'affondo e cambia gamba in aria.
cossack|Squat cosacco|Gambe larghe: scendi su una, l'altra resta tesa.
pistol|Squat su una gamba|Scendi su una gamba con l'altra tesa avanti. Lentamente.
calf|Sollevamento polpacci|Sali sulle punte, tieni un secondo, scendi lentamente.
bridge|Ponte per i glutei|Spingi su i fianchi e contrai i glutei. Non inarcare la schiena.
bridge1|Ponte su una gamba|Una gamba tesa in aria, l'altra spinge. Bacino in piano.
plank|Plank|Sugli avambracci, corpo in linea. Addome e glutei contratti.
sideplank|Plank laterale|Gomito sotto la spalla, fianchi alti. Cambia lato a metà tempo.
hollow|Hollow hold|Zona lombare a terra, solleva spalle e gambe tese. Mantieni.
crunch|Crunch|Stacca le scapole guardando in alto. Non tirare il collo.
legraise|Sollevamento gambe|Abbassa lentamente le gambe tese, zona lombare a terra.
bicycle|Crunch bicicletta|Gomito al ginocchio opposto, l'altra gamba si distende.
climber|Mountain climber|In plank porta le ginocchia al petto alternandole. Fianchi bassi.
taps|Tocchi alle spalle|In plank tocca la spalla opposta senza muovere i fianchi.
bear|Posizione dell'orso|A quattro zampe con le ginocchia appena sollevate. Schiena piatta.
lsit|L-sit|Alle parallele, gambe tese in orizzontale. Spalle basse, gomiti tesi.
superman|Superman|A pancia in giù solleva insieme braccia, petto e gambe.
birddog|Bird dog|A quattro zampe distendi braccio e gamba opposti. Fianchi fermi.
burpee|Burpee|Squat, plank, ritorno e salto. Ritmo costante.
hang|Sospensione alla sbarra|Appenditi a braccia tese, spalle leggermente basse.
row|Rematore inverso|Corpo dritto sotto una sbarra bassa, porta il petto alla sbarra.
chinup|Trazioni supine|Palmi verso di te, gomiti in basso finché il mento supera la sbarra.
pullup|Trazioni prone|Palmi in avanti, scapole addotte, petto alla sbarra.
kneeraise|Ginocchia al petto in sospensione|Appeso, porta le ginocchia al petto senza oscillare.
hanglegs|Gambe tese in sospensione|Solleva le gambe tese in orizzontale o più su, scendi piano.
fold|Piegamento in avanti|Lascia cadere il busto dai fianchi, collo rilassato.
cobra|Cobra|A pancia in giù solleva il petto con le braccia, apri le spalle.
child|Posizione del bambino|Siediti sui talloni, braccia avanti, respira a fondo.
quad|Allungamento quadricipite|In piedi porta il tallone al gluteo. Cambia gamba a metà tempo.
dbcurl|Curl con manubri|Gomiti vicini al busto, porta i manubri alle spalle e scendi piano.
dbpress|Spinte sopra la testa con manubri|Spingi i manubri verso l'alto. Addome contratto, non inarcare la schiena.
dblat|Alzate laterali|Alza le braccia leggermente piegate fino alle spalle, scendi piano.
dbrow|Rematore con manubri|Busto inclinato e schiena dritta, tira i gomiti verso i fianchi.
dbsquat|Squat con manubri|Manubri ai lati. Fianchi indietro, talloni a terra, schiena dritta.
dblunge|Affondi con manubri|Fai un passo, ginocchio dietro quasi a terra, poi torna. Busto dritto.
dbrdl|Stacchi con manubri|Porta indietro i fianchi a schiena dritta, manubri vicino alle gambe.
dbfloor|Spinte a terra con manubri|Sdraiato, spingi i manubri sopra il petto. Gomiti a circa 45°.
bbsquat|Squat con bilanciere|Bilanciere sulla parte alta della schiena, non sul collo. Scendi a schiena dritta.
bbdead|Stacchi con bilanciere|Bilanciere vicino alle tibie, schiena dritta. Sali spingendo il pavimento.
bbrow|Rematore con bilanciere|Inclinato, porta il bilanciere all'addome e stringi le scapole.
bbpress|Lento avanti con bilanciere|Spingi il bilanciere dalle spalle sopra la testa, addome e glutei contratti.
bbcurl|Curl con bilanciere|Presa supina, gomiti fermi al busto. Senza slancio.
bbthrust|Thruster con bilanciere|Risali dallo squat e spingi il bilanciere in alto in un solo gesto.
bblunge|Affondi con bilanciere|Bilanciere sulle spalle. Passo avanti, ginocchio dietro basso, busto dritto.
rope|Salto con la corda|Salti bassi sugli avampiedi, gira la corda con i polsi.
ropealt|Corda: corsa|Salta da un piede all'altro come in una corsa leggera.
ropehigh|Corda: ginocchia alte|Alza un ginocchio all'altezza dei fianchi a ogni giro.
ropeside|Corda: laterale|Salta a piedi uniti a destra e a sinistra, ginocchia morbide.
ropejack|Corda: jumping jack|Atterra a piedi larghi e uniti, alternando.
sneck|Allungamento del collo|Inclina lentamente la testa verso una spalla, poi verso l'altra.
sshoulder|Allungamento della spalla|Porta il braccio teso al petto. Cambia lato a metà tempo.
stri|Allungamento del tricipite|Gomito in alto, mano dietro la nuca, tira piano con l'altra mano.
schest|Apertura del petto|Intreccia le mani dietro la schiena, apri il petto e alza le braccia.
sside|Piegamento laterale|Braccio sopra la testa, inclinati di lato senza ruotare il busto.
scat|Gatto-mucca|A quattro zampe, arrotonda e inarca la schiena con il respiro.
sdog|Cane a testa in giù|Fianchi alti, talloni verso terra, schiena lunga.
sbutter|Farfalla|Seduto, unisci i piedi e lascia scendere le ginocchia.
sseat|Piegamento da seduto|Gambe tese, allunga la schiena e porta le mani ai piedi.
stwist|Torsione da seduto|Piede oltre la gamba tesa, ruota verso il ginocchio piegato.
ship|Flessori dell'anca|In ginocchio, un piede avanti. Porta avanti i fianchi, busto dritto.
scalf|Allungamento del polpaccio|Gamba dietro tesa, tallone a terra, piega il ginocchio davanti.
sham|Allungamento dei femorali|Tallone avanti, gamba tesa. Inclinati a schiena dritta.
sfig|Allungamento del gluteo|Sdraiato, caviglia sul ginocchio, avvicina la coscia.
swide|Piegamento a gambe larghe|Gambe larghe, scendi col busto tra le gambe, collo rilassato.`,
pt: `march|Marcha no lugar|Eleve os joelhos à altura da anca e mova os braços. Respire com calma.
jacks|Polichinelos|Salte abrindo pernas e braços e volte. Aterre com suavidade.
arms|Círculos com os braços|Círculos grandes com braços esticados e ombros baixos.
highknees|Joelhos altos|Corra no lugar na ponta dos pés, joelhos à altura da anca.
kneepush|Flexões de joelhos|Linha reta dos joelhos à cabeça. Desça o peito quase ao chão.
pushup|Flexões|Corpo reto como uma prancha, cotovelos a cerca de 45°. Desça e empurre.
diamond|Flexões diamante|Mãos juntas em losango sob o peito, cotovelos junto ao corpo.
pike|Flexões pike|Anca alta, cabeça entre as mãos. Os ombros trabalham.
archer|Flexões arqueiro|Mãos largas: desça sobre um braço, o outro fica esticado. Alterne.
dips|Fundos na cadeira|Mãos na borda de uma cadeira estável, baixe a anca mesmo à frente.
handstand|Parada de mãos|Empurre o chão, contraia abdómen e glúteos. Comece junto à parede.
squat|Agachamentos|Anca para trás até coxas paralelas. Joelhos alinhados, calcanhares no chão.
jumpsquat|Agachamentos com salto|Salte com força do agachamento e aterre com suavidade.
lunge|Afundos|Dê um passo e desça o joelho de trás quase ao chão. Tronco direito.
jumplunge|Afundos com salto|Salte do afundo e troque de perna no ar.
cossack|Agachamento cossaco|Pernas largas: desça sobre uma, a outra fica esticada.
pistol|Agachamento numa perna|Desça numa perna com a outra esticada à frente. Devagar.
calf|Elevação de gémeos|Suba bem na ponta dos pés, segure um segundo, desça devagar.
bridge|Ponte de glúteos|Empurre a anca para cima e contraia os glúteos. Não arqueie a lombar.
bridge1|Ponte numa perna|Uma perna esticada no ar, a outra empurra. Bacia nivelada.
plank|Prancha|Sobre os antebraços, corpo alinhado. Abdómen e glúteos firmes.
sideplank|Prancha lateral|Cotovelo sob o ombro, anca alta. Troque de lado a meio do tempo.
hollow|Hollow hold|Lombar no chão, eleve ombros e pernas esticadas. Segure.
crunch|Abdominais|Descole as omoplatas olhando para cima. Não puxe o pescoço.
legraise|Elevação de pernas|Desça as pernas esticadas devagar, lombar colada ao chão.
bicycle|Bicicleta|Cotovelo ao joelho oposto, a outra perna estica.
climber|Escalador|Em prancha, leve os joelhos ao peito alternadamente. Anca baixa.
taps|Toques nos ombros|Em prancha, toque no ombro oposto sem mexer a anca.
bear|Posição do urso|De gatas com os joelhos quase a tocar no chão. Costas direitas.
lsit|L-sit|Nas paralelas, pernas esticadas na horizontal. Ombros baixos, cotovelos retos.
superman|Super-homem|De barriga para baixo, eleve braços, peito e pernas juntos.
birddog|Bird dog|De gatas, estique braço e perna opostos. Anca imóvel.
burpee|Burpees|Agachamento, prancha, volta e salto. Ritmo constante.
hang|Suspensão na barra|Pendure-se com braços esticados, ombros ligeiramente baixos.
row|Remada invertida|Corpo reto sob uma barra baixa, puxe o peito até ela.
chinup|Elevações supinas|Palmas para si, cotovelos para baixo até o queixo passar a barra.
pullup|Elevações pronadas|Palmas para a frente, junte as omoplatas e leve o peito à barra.
kneeraise|Joelhos ao peito suspenso|Pendurado, leve os joelhos ao peito sem balançar.
hanglegs|Elevação de pernas suspenso|Eleve as pernas esticadas à horizontal ou mais, desça devagar.
fold|Flexão à frente|Deixe cair o tronco a partir da anca, pescoço relaxado.
cobra|Cobra|De barriga para baixo, eleve o peito com os braços, abra os ombros.
child|Postura da criança|Sente-se nos calcanhares, braços à frente, respire fundo.
quad|Alongamento do quadricípite|De pé, puxe o calcanhar ao glúteo. Troque a meio do tempo.
dbcurl|Curl com halteres|Cotovelos junto ao corpo, suba os halteres aos ombros e desça devagar.
dbpress|Press de ombros com halteres|Empurre os halteres para cima. Abdómen firme, sem arquear as costas.
dblat|Elevações laterais|Suba os braços ligeiramente fletidos até aos ombros, desça devagar.
dbrow|Remada com halteres|Incline-se com as costas direitas e puxe os cotovelos para a anca.
dbsquat|Agachamentos com halteres|Halteres ao lado do corpo. Anca atrás, calcanhares no chão, costas direitas.
dblunge|Afundos com halteres|Dê um passo, joelho de trás quase no chão, e volte. Tronco direito.
dbrdl|Peso morto com halteres|Leve a anca atrás com as costas direitas, halteres perto das pernas.
dbfloor|Press no chão com halteres|Deitado, empurre os halteres acima do peito. Cotovelos a cerca de 45°.
bbsquat|Agachamentos com barra|Barra na parte alta das costas, não no pescoço. Desça com as costas direitas.
bbdead|Peso morto com barra|Barra junto às canelas, costas direitas. Suba empurrando o chão.
bbrow|Remada com barra|Inclinado, puxe a barra até ao abdómen e junte as omoplatas.
bbpress|Press militar com barra|Empurre a barra dos ombros para cima da cabeça, abdómen e glúteos firmes.
bbcurl|Curl com barra|Pega supinada, cotovelos quietos junto ao corpo. Sem balanço.
bbthrust|Thrusters com barra|Suba do agachamento e empurre a barra para cima num só gesto.
bblunge|Afundos com barra|Barra nos ombros. Passo à frente, joelho de trás baixo, tronco direito.
rope|Saltar à corda|Saltos baixos na ponta dos pés, rode a corda com os pulsos.
ropealt|Corda: corrida|Salte de um pé para o outro como numa corrida leve.
ropehigh|Corda: joelhos altos|Suba um joelho à altura da anca em cada volta.
ropeside|Corda: lateral|Salte com os dois pés para a esquerda e a direita, joelhos soltos.
ropejack|Corda: polichinelo|Aterre com os pés afastados e juntos, alternando.
sneck|Alongamento do pescoço|Incline a cabeça devagar para um ombro e depois para o outro.
sshoulder|Alongamento do ombro|Puxe o braço esticado para o peito. Troque a meio do tempo.
stri|Alongamento do tríceps|Cotovelo para cima, mão atrás da nuca, puxe com a outra mão.
schest|Abertura do peito|Entrelace as mãos atrás das costas, abra o peito e suba os braços.
sside|Inclinação lateral|Braço acima da cabeça, incline-se para o lado sem rodar o tronco.
scat|Gato-vaca|De gatas, arredonde e arqueie as costas com a respiração.
sdog|Cão a olhar para baixo|Anca alta, calcanhares para o chão, costas longas.
sbutter|Borboleta|Sentado, junte os pés e deixe cair os joelhos.
sseat|Flexão sentado|Pernas esticadas, alongue as costas e leve as mãos aos pés.
stwist|Torção sentado|Pé por cima da perna esticada, rode para o joelho dobrado.
ship|Flexores da anca|De joelhos, um pé à frente. Leve a anca à frente, tronco direito.
scalf|Alongamento do gémeo|Perna de trás esticada, calcanhar no chão, dobre o joelho da frente.
sham|Alongamento dos isquiotibiais|Calcanhar à frente, perna esticada. Incline-se com as costas direitas.
sfig|Alongamento do glúteo|Deitado, tornozelo sobre o joelho, puxe a coxa para si.
swide|Flexão de pernas afastadas|Pernas largas, desça o tronco entre elas, pescoço relaxado.`,
uk: `march|Марш на місці|Піднімай коліна до рівня стегон і працюй руками. Дихай спокійно.
jacks|Стрибки «зірочка»|Стрибни, розводячи ноги й руки, і повернись. Приземляйся м'яко.
arms|Кола руками|Великі кола прямими руками, плечі тримай низько.
highknees|Біг з високими колінами|Біжи на місці на носках, коліна на рівні стегон.
kneepush|Віджимання з колін|Пряма лінія від колін до голови. Опусти груди майже до підлоги.
pushup|Віджимання|Тіло рівне, як дошка, лікті близько 45°. Опустись і виштовхнись.
diamond|Діамантові віджимання|Долоні разом під грудьми ромбом, лікті біля тіла.
pike|Віджимання «щука»|Таз високо, голова між долонями. Працюють плечі.
archer|Віджимання лучника|Широкий упор: опустись на одну руку, друга пряма. Чергуй.
dips|Віджимання від стільця|Долоні на краю стійкого стільця, опускай таз просто перед ним.
handstand|Стійка на руках|Відштовхуй підлогу, напруж прес і сідниці. Починай біля стіни.
squat|Присідання|Таз назад до паралелі стегон. Коліна над стопами, п'яти на підлозі.
jumpsquat|Присідання зі стрибком|Вистрибни з присіду і м'яко приземлись.
lunge|Випади|Зроби крок і опусти заднє коліно майже до підлоги. Тулуб рівно.
jumplunge|Випади зі стрибком|Стрибни з випаду й зміни ноги в повітрі.
cossack|Козацький присід|Широка стійка: опустись на одну ногу, другу тримай прямою.
pistol|Присід на одній нозі|Опускайся на одній нозі, друга пряма попереду. Повільно.
calf|Підйоми на носки|Піднімись високо на носки, затримайся на секунду, повільно опустись.
bridge|Сідничний місток|Виштовхни таз угору й напруж сідниці. Не прогинай поперек.
bridge1|Місток на одній нозі|Одна нога пряма в повітрі, друга штовхає. Таз рівно.
plank|Планка|На передпліччях, тіло в одну лінію. Напруж прес і сідниці.
sideplank|Бокова планка|Лікоть під плечем, таз високо. На половині часу зміни бік.
hollow|Човник на спині|Притисни поперек, підніми плечі й прямі ноги. Тримай.
crunch|Скручування|Відірви лопатки від підлоги, дивись угору. Не тягни шию.
legraise|Підйом ніг лежачи|Повільно опускай прямі ноги, поперек притиснутий.
bicycle|Велосипед|Лікоть до протилежного коліна, другу ногу випрямляй.
climber|Скелелаз|В упорі по черзі підтягуй коліна до грудей. Таз низько.
taps|Дотики до плечей|В упорі торкайся протилежного плеча, не хитай тазом.
bear|Ведмідь|Навкарачки, коліна трохи над підлогою. Спина рівна.
lsit|Кутник (L-sit)|На брусах тримай прямі ноги горизонтально. Плечі вниз, лікті прямі.
superman|Супермен|Лежачи на животі, підніми разом руки, груди й ноги.
birddog|Птах-собака|Навкарачки випрями протилежні руку й ногу. Таз нерухомий.
burpee|Берпі|Присід, упор, повернення і стрибок. Тримай рівний темп.
hang|Вис на турніку|Висни на прямих руках, плечі трохи опусти.
row|Горизонтальні підтягування|Тіло пряме під низькою перекладиною, підтягни до неї груди.
chinup|Підтягування зворотним хватом|Долоні до себе, лікті вниз, доки підборіддя не мине перекладину.
pullup|Підтягування прямим хватом|Долоні від себе, зведи лопатки й підтягни груди до перекладини.
kneeraise|Підйом колін у висі|У висі підтягни коліна до грудей без розгойдування.
hanglegs|Підйом ніг у висі|Підніми прямі ноги до горизонталі або вище, повільно опусти.
fold|Нахил уперед|Нахились від тазу, розслаб шию. Коліна можна зігнути.
cobra|Кобра|Лежачи на животі, підніми груди на руках, розкрий плечі.
child|Поза дитини|Сядь на п'яти, витягни руки вперед, дихай глибоко.
quad|Розтяжка стегна|Стоячи, підтягни п'яту до сідниці. На половині зміни ногу.
dbcurl|Згинання з гантелями|Лікті біля тулуба, підніми гантелі до плечей і повільно опусти.
dbpress|Жим гантелей над головою|Виштовхни гантелі від плечей угору. Прес напружений, не прогинайся.
dblat|Розведення рук у сторони|Підніми злегка зігнуті руки до рівня плечей, повільно опусти.
dbrow|Тяга гантелей у нахилі|Нахились із рівною спиною і тягни лікті до стегон.
dbsquat|Присідання з гантелями|Гантелі з боків. Таз назад, п'яти на підлозі, спина рівна.
dblunge|Випади з гантелями|Зроби крок, заднє коліно майже до підлоги, повернись. Тулуб рівно.
dbrdl|Станова тяга з гантелями|Відводь таз назад із рівною спиною, гантелі біля ніг.
dbfloor|Жим гантелей лежачи|Лежачи, виштовхни гантелі над груди. Лікті близько 45°.
bbsquat|Присідання з грифом|Гриф на верху спини, не на шиї. Опускайся з рівною спиною.
bbdead|Станова тяга з грифом|Гриф біля гомілок, спина рівна. Вставай, відштовхуючи підлогу.
bbrow|Тяга грифа в нахилі|У нахилі підтягни гриф до живота і зведи лопатки.
bbpress|Жим грифа над головою|Виштовхни гриф від плечей над головою, напруж прес і сідниці.
bbcurl|Згинання з грифом|Хват знизу, лікті нерухомо біля тулуба. Без розгойдування.
bbthrust|Трастери з грифом|Встань із присіду і одним рухом виштовхни гриф над головою.
bblunge|Випади з грифом|Гриф на плечах. Крок уперед, заднє коліно низько, тулуб рівно.
rope|Скакалка|Низькі стрибки на носках, крути мотузку зап'ястями.
ropealt|Скакалка: біг|Перестрибуй з ноги на ногу, як у легкому бігу.
ropehigh|Скакалка: високі коліна|На кожному оберті підіймай коліно до рівня стегон.
ropeside|Скакалка: убік|Стрибай двома ногами ліворуч і праворуч, коліна м'які.
ropejack|Скакалка: «зірочка»|Приземляйся по черзі ноги нарізно й разом.
sneck|Розтяжка шиї|Повільно нахиляй голову до одного плеча, потім до другого.
sshoulder|Розтяжка плеча|Притягни пряму руку до грудей. На половині часу зміни бік.
stri|Розтяжка трицепса|Лікоть угору, долоня за шиєю, іншою рукою м'яко тягни лікоть.
schest|Розкриття грудей|Зчепи руки за спиною, розкрий груди й підніми руки.
sside|Нахил убік|Рука над головою, нахились убік без повороту тулуба.
scat|Кішка-корова|Навкарачки по черзі округлюй і прогинай спину з диханням.
sdog|Собака мордою вниз|Таз високо, п'яти до підлоги, спина довга.
sbutter|Метелик|Сидячи, з'єднай стопи й дозволь колінам опуститися.
sseat|Нахил сидячи|Ноги прямі, витягни спину й тягнись до стоп.
stwist|Скручування сидячи|Стопа за прямою ногою, поверни тулуб до зігнутого коліна.
ship|Розтяжка стегнових згиначів|На коліні, одна стопа попереду. Подай таз уперед, тулуб рівно.
scalf|Розтяжка литки|Задня нога пряма, п'ята на підлозі, зігни переднє коліно.
sham|Розтяжка задньої поверхні стегна|П'ята попереду, нога пряма. Нахились із рівною спиною.
sfig|Розтяжка сідниці|Лежачи, поклади щиколотку на коліно й притягни стегно.
swide|Нахил із широкою стійкою|Широка стійка, опусти тулуб між ногами, розслаб шию.`,
};
export const EXT = Object.fromEntries(Object.entries(L).map(([k, s]) => [k, Object.fromEntries(s.split('\n').map(l => { const [id, n, d] = l.split('|'); return [id, { n, d }] }))]));
