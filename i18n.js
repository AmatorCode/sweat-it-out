// Teksty interfejsu. Kolejność: pl|en|de|es|fr|it|pt|uk
import { EXT } from './ex-i18n.js';
export const LANGS = { pl: 'Polski', en: 'English', de: 'Deutsch', es: 'Español', fr: 'Français', it: 'Italiano', pt: 'Português', uk: 'Українська' };
const R = `app|Sweat it out|Sweat it out|Sweat it out|Sweat it out|Sweat it out|Sweat it out|Sweat it out|Sweat it out
train|Trening|Workout|Training|Entreno|Séance|Allenamento|Treino|Тренування
cal|Kalendarz|Calendar|Kalender|Calendario|Calendrier|Calendario|Calendário|Календар
diet|Dieta|Diet|Ernährung|Dieta|Nutrition|Dieta|Dieta|Харчування
prog|Postępy|Progress|Fortschritt|Progreso|Progrès|Progressi|Progresso|Прогрес
set|Ustawienia|Settings|Optionen|Ajustes|Réglages|Impostazioni|Definições|Параметри
start|Start|Start|Start|Empezar|Démarrer|Inizia|Começar|Старт
plan15|15 minut, zmiana co 30 sekund|15 minutes, new move every 30 seconds|15 Minuten, Wechsel alle 30 Sekunden|15 minutos, cambio cada 30 segundos|15 minutes, changement toutes les 30 secondes|15 minuti, cambio ogni 30 secondi|15 minutos, troca a cada 30 segundos|15 хвилин, зміна кожні 30 секунд
level|Intensywność|Intensity|Intensität|Intensidad|Intensité|Intensità|Intensidade|Інтенсивність
l1|Łatwy|Easy|Leicht|Fácil|Facile|Facile|Fácil|Легкий
l2|Średni|Medium|Mittel|Media|Moyen|Media|Média|Середній
l3|Trudny|Hard|Schwer|Alta|Difficile|Alta|Alta|Важкий
focus|Partia ciała|Focus|Schwerpunkt|Zona|Zone|Zona|Zona|Акцент
full|Całe ciało|Full body|Ganzkörper|Cuerpo entero|Corps entier|Tutto il corpo|Corpo inteiro|Все тіло
upper|Góra|Upper|Oberkörper|Superior|Haut|Parte alta|Superior|Верх
legs|Nogi|Legs|Beine|Piernas|Jambes|Gambe|Pernas|Ноги
core|Brzuch|Core|Bauch|Abdomen|Abdos|Addome|Abdómen|Прес
gear|Mam pod ręką|I have|Vorhanden|Tengo|J'ai|Ho a disposizione|Tenho|Є під рукою
bar|Drążek|Pull-up bar|Klimmzugstange|Barra|Barre de traction|Sbarra|Barra|Турнік
chair|Krzesło|Chair|Stuhl|Silla|Chaise|Sedia|Cadeira|Стілець
par|Poręcze|Parallettes|Barren|Paralelas|Barres parallèles|Parallele|Paralelas|Бруси
shuffle|Losuj zestaw|Shuffle|Neu mischen|Mezclar|Mélanger|Mescola|Baralhar|Перемішати
swap|Zamień|Swap|Tauschen|Cambiar|Changer|Cambia|Trocar|Замінити
list|Zestaw ćwiczeń|Exercise plan|Übungsplan|Plan de ejercicios|Programme|Programma|Plano de exercícios|План вправ
all|Wszystkie ćwiczenia|All exercises|Alle Übungen|Todos los ejercicios|Tous les exercices|Tutti gli esercizi|Todos os exercícios|Усі вправи
next|Następne|Next|Nächste|Siguiente|Suivant|Prossimo|Seguinte|Далі
ready|Przygotuj się|Get ready|Mach dich bereit|Prepárate|Prépare-toi|Preparati|Prepare-se|Приготуйся
half|Zmień stronę|Switch sides|Seite wechseln|Cambia de lado|Change de côté|Cambia lato|Troque de lado|Зміни бік
pause|Pauza|Pause|Pause|Pausa|Pause|Pausa|Pausa|Пауза
resume|Wznów|Resume|Weiter|Reanudar|Reprendre|Riprendi|Retomar|Продовжити
skip|Pomiń|Skip|Überspringen|Saltar|Passer|Salta|Saltar|Пропустити
back|Poprzednie|Previous|Zurück|Anterior|Précédent|Precedente|Anterior|Попередня
end|Zakończ|Finish|Beenden|Terminar|Terminer|Termina|Terminar|Завершити
done|Trening ukończony|Workout complete|Training geschafft|Entreno completado|Séance terminée|Allenamento completato|Treino concluído|Тренування завершено
saved|Zapisano w kalendarzu|Saved to your calendar|Im Kalender gespeichert|Guardado en el calendario|Enregistré dans le calendrier|Salvato nel calendario|Guardado no calendário|Збережено в календарі
min|min|min|Min.|min|min|min|min|хв
kcal|kcal|kcal|kcal|kcal|kcal|kcal|kcal|ккал
today|Dzisiaj|Today|Heute|Hoy|Aujourd'hui|Oggi|Hoje|Сьогодні
prevm|Poprzedni|Previous|Zurück|Anterior|Précédent|Precedente|Anterior|Попередній
note|Notatka|Note|Notiz|Nota|Note|Nota|Nota|Нотатка
noteph|Samopoczucie, cele, uwagi…|How it felt, goals, remarks…|Befinden, Ziele, Anmerkungen…|Sensaciones, metas, comentarios…|Ressenti, objectifs, remarques…|Sensazioni, obiettivi, note…|Como correu, metas, observações…|Самопочуття, цілі, зауваження…
exdone|Ćwiczenia tego dnia|Exercises this day|Übungen an diesem Tag|Ejercicios del día|Exercices du jour|Esercizi del giorno|Exercícios do dia|Вправи цього дня
exhint|Treningi zapisują się same. Zaznacz to, co zrobiono poza aplikacją, albo dodaj plan na później.|Workouts are logged automatically. Tick what you did outside the app, or add a plan for later.|Trainings werden automatisch gespeichert. Hake Übungen außerhalb der App ab oder plane voraus.|Los entrenos se guardan solos. Marca lo que hiciste fuera de la app o planifica.|Les séances s'enregistrent seules. Coche ce que tu as fait hors de l'app ou planifie.|Gli allenamenti si salvano da soli. Spunta ciò che hai fatto fuori dall'app o pianifica.|Os treinos ficam guardados sozinhos. Marque o que fez fora da app ou planeie.|Тренування зберігаються автоматично. Познач зроблене поза застосунком або заплануй.
addex|Dodaj ćwiczenie|Add exercise|Übung hinzufügen|Añadir ejercicio|Ajouter un exercice|Aggiungi esercizio|Adicionar exercício|Додати вправу
add|Dodaj|Add|Hinzufügen|Añadir|Ajouter|Aggiungi|Adicionar|Додати
del|Usuń|Remove|Entfernen|Quitar|Supprimer|Rimuovi|Remover|Видалити
print|Drukuj|Print|Drucken|Imprimir|Imprimer|Stampa|Imprimir|Друк
savehtml|Zapisz do druku|Save for printing|Zum Drucken speichern|Guardar para imprimir|Enregistrer pour imprimer|Salva per la stampa|Guardar para imprimir|Зберегти для друку
limit|Dzienny limit kalorii|Daily calorie limit|Tägliches Kalorienlimit|Límite diario de calorías|Limite calorique par jour|Limite calorico giornaliero|Limite diário de calorias|Денний ліміт калорій
left|zostało|left|übrig|restantes|restantes|rimaste|restantes|залишилось
over|powyżej limitu|over the limit|über dem Limit|sobre el límite|au-dessus de la limite|oltre il limite|acima do limite|понад ліміт
meal|Posiłek|Meal|Mahlzeit|Comida|Repas|Pasto|Refeição|Страва
water|Woda (szklanki)|Water (glasses)|Wasser (Gläser)|Agua (vasos)|Eau (verres)|Acqua (bicchieri)|Água (copos)|Вода (склянки)
calc|Oblicz zapotrzebowanie|Estimate my needs|Bedarf berechnen|Calcular mis necesidades|Calculer mes besoins|Calcola il fabbisogno|Calcular necessidades|Розрахувати потребу
sex|Płeć|Sex|Geschlecht|Sexo|Sexe|Sesso|Sexo|Стать
fem|Kobieta|Female|Frau|Mujer|Femme|Donna|Mulher|Жінка
mal|Mężczyzna|Male|Mann|Hombre|Homme|Uomo|Homem|Чоловік
age|Wiek|Age|Alter|Edad|Âge|Età|Idade|Вік
height|Wzrost (cm)|Height (cm)|Größe (cm)|Altura (cm)|Taille (cm)|Altezza (cm)|Altura (cm)|Зріст (см)
weight|Masa ciała (kg)|Body weight (kg)|Körpergewicht (kg)|Peso (kg)|Poids (kg)|Peso (kg)|Peso (kg)|Вага (кг)
act|Aktywność|Activity|Aktivität|Actividad|Activité|Attività|Atividade|Активність
a1|Siedząca|Sedentary|Sitzend|Sedentaria|Sédentaire|Sedentaria|Sedentária|Сидяча
a2|Lekka|Light|Leicht|Ligera|Légère|Leggera|Leve|Легка
a3|Umiarkowana|Moderate|Mäßig|Moderada|Modérée|Moderata|Moderada|Помірна
a4|Wysoka|High|Hoch|Alta|Élevée|Alta|Alta|Висока
goal|Cel|Goal|Ziel|Objetivo|Objectif|Obiettivo|Objetivo|Мета
g0|Utrzymanie|Maintain|Halten|Mantener|Maintenir|Mantenere|Manter|Утримання
g1|Spokojna redukcja|Gentle weight loss|Sanft abnehmen|Bajar suavemente|Perte douce|Calo graduale|Perda gradual|Поступове схуднення
g2|Budowa mięśni|Build muscle|Muskelaufbau|Ganar músculo|Prise de muscle|Massa muscolare|Ganhar músculo|Набір м'язів
use|Ustaw jako limit|Use as my limit|Als Limit setzen|Usar como límite|Utiliser comme limite|Usa come limite|Usar como limite|Встановити ліміт
calcn|Szacunek (Mifflin-St Jeor), nie porada medyczna. Najniższy limit to 1200 kcal. Dla osób dorosłych; w ciąży, przy chorobie lub zaburzeniach odżywiania ustal dietę z lekarzem.|An estimate (Mifflin-St Jeor), not medical advice. The lowest limit is 1200 kcal. For adults; if pregnant, ill or living with an eating disorder, plan your diet with a doctor.|Schätzung (Mifflin-St Jeor), keine medizinische Beratung. Untergrenze 1200 kcal. Für Erwachsene; bei Schwangerschaft, Krankheit oder Essstörung bitte ärztlich abklären.|Estimación (Mifflin-St Jeor), no es consejo médico. Mínimo 1200 kcal. Para adultos; en embarazo, enfermedad o trastorno alimentario, consulta a un médico.|Estimation (Mifflin-St Jeor), pas un avis médical. Minimum 1200 kcal. Pour adultes ; grossesse, maladie ou trouble alimentaire : voir un médecin.|Stima (Mifflin-St Jeor), non è un parere medico. Minimo 1200 kcal. Per adulti; in gravidanza, malattia o disturbi alimentari consulta un medico.|Estimativa (Mifflin-St Jeor), não é conselho médico. Mínimo 1200 kcal. Para adultos; na gravidez, doença ou distúrbio alimentar, consulte um médico.|Оцінка (Mifflin-St Jeor), не медична порада. Мінімум 1200 ккал. Для дорослих; при вагітності, хворобі чи розладі харчування порадься з лікарем.
tips|Porady|Tips|Tipps|Consejos|Conseils|Consigli|Dicas|Поради
t1|Dodaj źródło białka do każdego posiłku: jajka, ryby, nabiał, rośliny strączkowe.|Add protein to every meal: eggs, fish, dairy, beans or lentils.|Iss zu jeder Mahlzeit Eiweiß: Eier, Fisch, Milchprodukte, Hülsenfrüchte.|Añade proteína a cada comida: huevos, pescado, lácteos, legumbres.|Ajoute des protéines à chaque repas : œufs, poisson, laitages, légumineuses.|Aggiungi proteine a ogni pasto: uova, pesce, latticini, legumi.|Junte proteína a cada refeição: ovos, peixe, laticínios, leguminosas.|Додавай білок до кожного прийому їжі: яйця, риба, молочне, бобові.
t2|Połowa talerza to warzywa i owoce, reszta to pełne ziarna i białko.|Fill half your plate with vegetables and fruit, the rest with whole grains and protein.|Halber Teller Gemüse und Obst, der Rest Vollkorn und Eiweiß.|Medio plato de verduras y fruta; el resto, cereales integrales y proteína.|Une demi-assiette de légumes et fruits, le reste en céréales complètes et protéines.|Metà piatto di verdura e frutta, il resto cereali integrali e proteine.|Meio prato de legumes e fruta; o resto, cereais integrais e proteína.|Половина тарілки — овочі й фрукти, решта — цільні злаки та білок.
t3|Większy posiłek jedz 2–3 godziny przed treningiem, małą przekąskę do godziny przed.|Eat a bigger meal 2–3 hours before training, a small snack up to an hour before.|Größere Mahlzeit 2–3 Stunden vor dem Training, kleiner Snack bis eine Stunde davor.|Come fuerte 2–3 horas antes de entrenar; un tentempié, hasta una hora antes.|Gros repas 2 à 3 heures avant la séance, petite collation jusqu'à une heure avant.|Pasto abbondante 2–3 ore prima, piccolo spuntino fino a un'ora prima.|Refeição maior 2–3 horas antes do treino; um lanche até uma hora antes.|Велику порцію їж за 2–3 години до тренування, перекус — до години.
t4|Pij regularnie przez cały dzień, a więcej w upał i w dni treningowe.|Drink regularly through the day, and more in heat and on training days.|Trinke regelmäßig, bei Hitze und an Trainingstagen mehr.|Bebe con regularidad, más con calor y los días de entreno.|Bois régulièrement, davantage par temps chaud et les jours de séance.|Bevi regolarmente, di più col caldo e nei giorni di allenamento.|Beba com regularidade, mais com calor e nos dias de treino.|Пий регулярно протягом дня, більше — у спеку й дні тренувань.
t5|Śpij 7–9 godzin. Mięśnie rosną podczas odpoczynku.|Sleep 7–9 hours. Muscles grow while you rest.|Schlafe 7–9 Stunden. Muskeln wachsen in der Ruhe.|Duerme 7–9 horas. El músculo crece al descansar.|Dors 7 à 9 heures. Les muscles se construisent au repos.|Dormi 7–9 ore. I muscoli crescono a riposo.|Durma 7–9 horas. Os músculos crescem no descanso.|Спи 7–9 годин. М'язи ростуть під час відпочинку.
streak|dni z rzędu|day streak|Tage in Folge|días seguidos|jours d'affilée|giorni di fila|dias seguidos|днів поспіль
total|minut łącznie|total minutes|Minuten gesamt|minutos en total|minutes au total|minuti totali|minutos no total|хвилин загалом
works|treningów|workouts|Trainings|entrenos|séances|allenamenti|treinos|тренувань
burn|spalone kcal|kcal burned|kcal verbrannt|kcal quemadas|kcal brûlées|kcal bruciate|kcal queimadas|спалено ккал
wgoal|Cel tygodnia (treningi)|Weekly goal (workouts)|Wochenziel (Trainings)|Meta semanal (entrenos)|Objectif hebdo (séances)|Obiettivo settimanale|Meta semanal (treinos)|Ціль на тиждень
cmin|Minuty treningu|Training minutes|Trainingsminuten|Minutos de entreno|Minutes d'entraînement|Minuti di allenamento|Minutos de treino|Хвилини тренувань
cwei|Masa ciała|Body weight|Körpergewicht|Peso corporal|Poids|Peso corporeo|Peso corporal|Вага тіла
ctop|Najczęstsze ćwiczenia|Most frequent exercises|Häufigste Übungen|Ejercicios más frecuentes|Exercices les plus fréquents|Esercizi più frequenti|Exercícios mais frequentes|Найчастіші вправи
r7|7 dni|7 days|7 Tage|7 días|7 jours|7 giorni|7 dias|7 днів
r30|30 dni|30 days|30 Tage|30 días|30 jours|30 giorni|30 dias|30 днів
r12|12 miesięcy|12 months|12 Monate|12 meses|12 mois|12 mesi|12 meses|12 місяців
rec|Rekordy|Personal bests|Bestleistungen|Récords|Records|Record|Recordes|Рекорди
recn|Wpisz swój najlepszy wynik|Enter your best result|Trage dein bestes Ergebnis ein|Anota tu mejor marca|Saisis ton meilleur résultat|Inserisci il tuo miglior risultato|Registe o seu melhor resultado|Введи найкращий результат
sec|s|s|s|s|s|s|s|с
reps|powt.|reps|Wdh.|reps|reps|rip.|reps|разів
badges|Odznaki|Badges|Abzeichen|Logros|Badges|Medaglie|Medalhas|Відзнаки
b1|Pierwszy trening|First workout|Erstes Training|Primer entreno|Première séance|Primo allenamento|Primeiro treino|Перше тренування
b2|7 dni z rzędu|7-day streak|7 Tage in Folge|7 días seguidos|7 jours d'affilée|7 giorni di fila|7 dias seguidos|7 днів поспіль
b3|10 treningów|10 workouts|10 Trainings|10 entrenos|10 séances|10 allenamenti|10 treinos|10 тренувань
b4|50 treningów|50 workouts|50 Trainings|50 entrenos|50 séances|50 allenamenti|50 treinos|50 тренувань
b5|1000 minut|1000 minutes|1000 Minuten|1000 minutos|1000 minutes|1000 minuti|1000 minutos|1000 хвилин
b6|30 różnych ćwiczeń|30 different exercises|30 verschiedene Übungen|30 ejercicios distintos|30 exercices différents|30 esercizi diversi|30 exercícios diferentes|30 різних вправ
empty|Brak danych. Pierwszy trening pojawi się tutaj.|No data yet. Your first workout will show up here.|Noch keine Daten. Dein erstes Training erscheint hier.|Aún no hay datos. Tu primer entreno aparecerá aquí.|Pas encore de données. Ta première séance apparaîtra ici.|Ancora nessun dato. Il primo allenamento apparirà qui.|Ainda sem dados. O primeiro treino aparecerá aqui.|Ще немає даних. Перше тренування з'явиться тут.
lang|Język|Language|Sprache|Idioma|Langue|Lingua|Idioma|Мова
auto|Automatycznie|Automatic|Automatisch|Automático|Automatique|Automatico|Automático|Автоматично
theme|Wygląd|Appearance|Darstellung|Apariencia|Apparence|Aspetto|Aparência|Вигляд
light|Jasny|Light|Hell|Claro|Clair|Chiaro|Claro|Світлий
dark|Ciemny|Dark|Dunkel|Oscuro|Sombre|Scuro|Escuro|Темний
qual|Jakość 3D|3D quality|3D-Qualität|Calidad 3D|Qualité 3D|Qualità 3D|Qualidade 3D|Якість 3D
qauto|Auto: dopasowana do ekranu|Auto: fits your screen|Auto: passt zum Bildschirm|Auto: según tu pantalla|Auto : adaptée à l'écran|Auto: adatta allo schermo|Auto: adapta-se ao ecrã|Авто: під твій екран
trainer|Trener 3D|3D trainer|3D-Trainer|Entrenador 3D|Coach 3D|Allenatore 3D|Treinador 3D|Тренер 3D
him|On|Him|Er|Él|Lui|Lui|Ele|Він
her|Ona|Her|Sie|Ella|Elle|Lei|Ela|Вона
sound|Dźwięk zmiany ćwiczenia|Exercise change sound|Signalton beim Wechsel|Sonido al cambiar|Son au changement|Suono al cambio|Som na mudança|Звук зміни вправи
voice|Głos czyta nazwy ćwiczeń|Voice reads exercise names|Stimme liest Übungsnamen|La voz lee los ejercicios|Voix qui lit les exercices|Voce che legge gli esercizi|Voz lê os exercícios|Голос називає вправи
sec1|Bezpieczeństwo|Security|Sicherheit|Seguridad|Sécurité|Sicurezza|Segurança|Безпека
secn|Treningi, notatki i dieta są szyfrowane AES-256-GCM i zostają tylko na tym urządzeniu. Aplikacja nie ma reklam ani śledzenia.|Workouts, notes and diet are encrypted with AES-256-GCM and stay on this device only. No ads or tracking.|Trainings, Notizen und Ernährung sind mit AES-256-GCM verschlüsselt und bleiben nur auf diesem Gerät. Keine Werbung, kein Tracking.|Entrenos, notas y dieta se cifran con AES-256-GCM y se quedan en este dispositivo. Sin anuncios ni rastreo.|Séances, notes et nutrition sont chiffrées en AES-256-GCM et restent sur cet appareil. Ni pub, ni suivi.|Allenamenti, note e dieta sono cifrati con AES-256-GCM e restano su questo dispositivo. Niente pubblicità o tracciamento.|Treinos, notas e dieta são cifrados com AES-256-GCM e ficam só neste dispositivo. Sem anúncios ou rastreio.|Тренування, нотатки й харчування шифруються AES-256-GCM і залишаються лише на цьому пристрої. Без реклами й стеження.
secs|Na serwerze konta są tylko: e-mail, skrót hasła, numer seryjny, wersja aplikacji, daty logowania i wpłaty.|The account server holds only: email, password hash, serial number, app version, sign-in dates and payments.|Auf dem Kontoserver liegen nur: E-Mail, Passwort-Hash, Seriennummer, App-Version, Anmeldedaten und Zahlungen.|En el servidor solo hay: correo, hash de contraseña, número de serie, versión, fechas de acceso y pagos.|Le serveur ne garde que : e-mail, empreinte du mot de passe, numéro de série, version, dates de connexion et paiements.|Sul server ci sono solo: e-mail, hash della password, numero di serie, versione, date di accesso e pagamenti.|No servidor ficam só: e-mail, hash da palavra-passe, número de série, versão, datas de acesso e pagamentos.|На сервері є лише: e-mail, хеш пароля, серійний номер, версія, дати входу й оплати.
pinset|Ustaw hasło aplikacji|Set an app password|App-Passwort festlegen|Poner contraseña|Définir un mot de passe|Imposta una password|Definir palavra-passe|Встановити пароль
pinoff|Wyłącz hasło|Turn password off|Passwort ausschalten|Quitar contraseña|Désactiver le mot de passe|Disattiva password|Remover palavra-passe|Вимкнути пароль
pinph|Hasło (min. 10 znaków)|Password (min. 10 characters)|Passwort (mind. 10 Zeichen)|Contraseña (mín. 10 caracteres)|Mot de passe (10 caractères min.)|Password (min. 10 caratteri)|Palavra-passe (mín. 10 caracteres)|Пароль (від 10 символів)
pinn|Zapomnianego hasła nie da się odzyskać. Zrób kopię zapasową.|A forgotten password can't be recovered. Make a backup.|Ein vergessenes Passwort ist nicht wiederherstellbar. Lege ein Backup an.|La contraseña olvidada no se puede recuperar. Haz una copia.|Un mot de passe oublié est irrécupérable. Fais une sauvegarde.|La password dimenticata non si recupera. Fai un backup.|Uma palavra-passe esquecida não se recupera. Faça uma cópia.|Забутий пароль не відновити. Зроби резервну копію.
lock|Zablokuj teraz|Lock now|Jetzt sperren|Bloquear ahora|Verrouiller|Blocca ora|Bloquear agora|Заблокувати
unlock|Odblokuj|Unlock|Entsperren|Desbloquear|Déverrouiller|Sblocca|Desbloquear|Розблокувати
badpin|Nieprawidłowe hasło|Wrong password|Falsches Passwort|Contraseña incorrecta|Mot de passe incorrect|Password errata|Palavra-passe errada|Неправильний пароль
waitn|Za dużo prób. Poczekaj:|Too many attempts. Wait:|Zu viele Versuche. Warte:|Demasiados intentos. Espera:|Trop d'essais. Attends :|Troppi tentativi. Attendi:|Demasiadas tentativas. Aguarde:|Забагато спроб. Зачекай:
exp|Zapisz zaszyfrowaną kopię|Save encrypted backup|Verschlüsseltes Backup speichern|Guardar copia cifrada|Enregistrer une sauvegarde chiffrée|Salva backup cifrato|Guardar cópia cifrada|Зберегти зашифровану копію
imp|Wczytaj kopię|Restore backup|Backup laden|Restaurar copia|Restaurer|Ripristina backup|Restaurar cópia|Відновити копію
wipe|Usuń wszystkie dane|Delete all data|Alle Daten löschen|Borrar todos los datos|Supprimer toutes les données|Elimina tutti i dati|Apagar todos os dados|Видалити всі дані
wipeq|Usunąć wszystkie dane z tego urządzenia? Tego nie da się cofnąć.|Delete all data from this device? This can't be undone.|Alle Daten von diesem Gerät löschen? Das ist endgültig.|¿Borrar todos los datos del dispositivo? No se puede deshacer.|Supprimer toutes les données de l'appareil ? C'est définitif.|Eliminare tutti i dati dal dispositivo? È irreversibile.|Apagar todos os dados do dispositivo? É irreversível.|Видалити всі дані з пристрою? Це незворотно.
impq|Wczytanie kopii zastąpi obecne dane.|Restoring replaces your current data.|Das Backup ersetzt die aktuellen Daten.|La copia sustituirá los datos actuales.|La sauvegarde remplacera les données actuelles.|Il backup sostituirà i dati attuali.|A cópia substituirá os dados atuais.|Копія замінить поточні дані.
impbad|Nie udało się otworzyć kopii. Sprawdź plik i hasło.|Couldn't open the backup. Check the file and password.|Backup konnte nicht geöffnet werden. Prüfe Datei und Passwort.|No se pudo abrir la copia. Revisa el archivo y la contraseña.|Impossible d'ouvrir la sauvegarde. Vérifie fichier et mot de passe.|Impossibile aprire il backup. Controlla file e password.|Não foi possível abrir a cópia. Verifique ficheiro e palavra-passe.|Не вдалося відкрити копію. Перевір файл і пароль.
ok|OK|OK|OK|Aceptar|OK|OK|OK|OK
cancel|Anuluj|Cancel|Abbrechen|Cancelar|Annuler|Annulla|Cancelar|Скасувати
close|Zamknij|Close|Schließen|Cerrar|Fermer|Chiudi|Fechar|Закрити
install|Zainstaluj aplikację|Install app|App installieren|Instalar app|Installer l'app|Installa app|Instalar app|Встановити застосунок
nosave|Ta przeglądarka nie pozwala zapisać danych na stałe. Zrób kopię przed zamknięciem.|This browser won't keep your data. Save a backup before closing.|Dieser Browser speichert nichts dauerhaft. Sichere vor dem Schließen.|Este navegador no conserva los datos. Haz una copia antes de cerrar.|Ce navigateur ne conserve pas les données. Fais une sauvegarde avant de fermer.|Questo browser non conserva i dati. Fai un backup prima di chiudere.|Este navegador não guarda os dados. Faça uma cópia antes de fechar.|Цей браузер не зберігає дані. Зроби копію перед закриттям.
health|Przerwij przy bólu, zawrotach głowy lub duszności. Przy chorobach zapytaj lekarza przed startem.|Stop if you feel pain, dizziness or shortness of breath. With a medical condition, ask a doctor first.|Bei Schmerz, Schwindel oder Atemnot aufhören. Bei Erkrankungen vorher ärztlich fragen.|Para si hay dolor, mareo o falta de aire. Si tienes una enfermedad, consulta antes al médico.|Arrête en cas de douleur, vertige ou essoufflement anormal. En cas de maladie, demande à un médecin.|Fermati in caso di dolore, vertigini o affanno. Se hai patologie, chiedi prima al medico.|Pare se sentir dor, tonturas ou falta de ar. Com doença, fale antes com o médico.|Зупинись при болю, запамороченні чи задишці. За наявності хвороб спершу порадься з лікарем.
muscles|Mięśnie|Muscles|Muskeln|Músculos|Muscles|Muscoli|Músculos|М'язи
m0|klatka|chest|Brust|pecho|pectoraux|petto|peito|груди
m1|plecy|back|Rücken|espalda|dos|schiena|costas|спина
m2|barki|shoulders|Schultern|hombros|épaules|spalle|ombros|плечі
m3|ramiona|arms|Arme|brazos|bras|braccia|braços|руки
m4|brzuch|core|Bauch|abdomen|abdos|addome|abdómen|прес
m5|pośladki|glutes|Po|glúteos|fessiers|glutei|glúteos|сідниці
m6|uda|thighs|Oberschenkel|muslos|cuisses|cosce|coxas|стегна
m7|łydki|calves|Waden|gemelos|mollets|polpacci|gémeos|литки
planned|zaplanowane|planned|geplant|planeado|prévu|pianificato|planeado|заплановано
prhead|Opis ćwiczeń|Exercise descriptions|Übungsbeschreibungen|Descripción de ejercicios|Description des exercices|Descrizione esercizi|Descrição dos exercícios|Опис вправ
screen|Ekran|Screen|Bildschirm|Pantalla|Écran|Schermo|Ecrã|Екран
info|Informacje|About|Info|Información|Infos|Informazioni|Informações|Інфо
iabout|15 minut kalisteniki z trenerem 3D. Bez reklam i śledzenia.|15 minutes of calisthenics with a 3D trainer. No ads or tracking.|15 Minuten Calisthenics mit 3D-Trainer. Ohne Werbung und Tracking.|15 minutos de calistenia con entrenador 3D. Sin anuncios ni rastreo.|15 minutes de callisthénie avec coach 3D. Sans pub ni suivi.|15 minuti di calistenia con allenatore 3D. Senza pubblicità o tracciamento.|15 minutos de calistenia com treinador 3D. Sem anúncios ou rastreio.|15 хвилин калістеніки з 3D-тренером. Без реклами й стеження.
istat|Twoja wersja|Your version|Deine Version|Tu versión|Ta version|La tua versione|A sua versão|Твоя версія
itrial|Pełna wersja próbna. Pozostało dni:|Full trial. Days left:|Volle Testversion. Verbleibende Tage:|Prueba completa. Días restantes:|Essai complet. Jours restants :|Prova completa. Giorni rimasti:|Teste completo. Dias restantes:|Повна пробна версія. Залишилось днів:
ifull|Pełna wersja do|Full version until|Vollversion bis|Versión completa hasta|Version complète jusqu'au|Versione completa fino al|Versão completa até|Повна версія до
full0|Pełna wersja bezterminowo|Full version, no end date|Vollversion ohne Enddatum|Versión completa sin límite|Version complète sans limite|Versione completa senza scadenza|Versão completa sem limite|Повна версія безстроково
endt|Okres pełnej wersji się zakończył|Your full version period has ended|Dein Vollversions-Zeitraum ist abgelaufen|Tu período de versión completa ha terminado|Ta période de version complète est terminée|Il periodo della versione completa è terminato|O período da versão completa terminou|Період повної версії завершився
plans|Pakiety|Plans|Pakete|Planes|Forfaits|Pacchetti|Pacotes|Пакети
buy|Zapłać przez PayPal|Pay with PayPal|Mit PayPal zahlen|Pagar con PayPal|Payer avec PayPal|Paga con PayPal|Pagar com PayPal|Оплатити через PayPal
incl|78 ćwiczeń w 5 rodzajach treningu, cała historia i wykresy, dieta bez limitu posiłków.|78 exercises in 5 workout types, full history and charts, unlimited meals.|78 Übungen in 5 Trainingsarten, ganzer Verlauf und Diagramme, unbegrenzte Mahlzeiten.|78 ejercicios en 5 tipos de entreno, todo el historial y gráficos, comidas sin límite.|78 exercices en 5 types de séance, historique et graphiques complets, repas illimités.|78 esercizi in 5 tipi di allenamento, storico e grafici completi, pasti senza limiti.|78 exercícios em 5 tipos de treino, histórico e gráficos completos, refeições sem limite.|78 вправ у 5 типах тренувань, уся історія й графіки, необмежені страви.
enopay|Płatności nie są jeszcze uruchomione.|Payments aren't available yet.|Zahlungen sind noch nicht verfügbar.|Los pagos aún no están disponibles.|Les paiements ne sont pas encore disponibles.|I pagamenti non sono ancora disponibili.|Os pagamentos ainda não estão disponíveis.|Оплата ще недоступна.
noacc|Nie masz jeszcze konta?|Don't have an account yet?|Noch kein Konto?|¿Aún no tienes cuenta?|Pas encore de compte ?|Non hai ancora un account?|Ainda não tem conta?|Ще не маєш акаунта?
hasacc|Masz już konto?|Already have an account?|Schon ein Konto?|¿Ya tienes cuenta?|Déjà un compte ?|Hai già un account?|Já tem conta?|Уже маєш акаунт?
ilim|Wersja podstawowa|Basic version|Basisversion|Versión básica|Version de base|Versione base|Versão básica|Базова версія
ilimn|Bez opłaconego okresu zostaje 5 ćwiczeń, wgląd w ostatni dzień treningowy i jeden posiłek dziennie. Starsze dane są bezpieczne i wrócą po odblokowaniu.|Without a paid period you keep 5 exercises, a view of your last training day and one meal a day. Older data is safe and returns when you unlock.|Ohne bezahlten Zeitraum bleiben 5 Übungen, der letzte Trainingstag und eine Mahlzeit pro Tag. Ältere Daten bleiben sicher und erscheinen nach dem Freischalten wieder.|Sin un período pagado quedan 5 ejercicios, tu último día de entreno y una comida al día. Los datos anteriores están a salvo y vuelven al desbloquear.|Sans période payée : 5 exercices, le dernier jour d'entraînement et un repas par jour. Les anciennes données sont conservées et reviennent au déblocage.|Senza un periodo pagato restano 5 esercizi, l'ultimo giorno di allenamento e un pasto al giorno. I dati precedenti sono al sicuro e tornano con lo sblocco.|Sem período pago ficam 5 exercícios, o último dia de treino e uma refeição por dia. Os dados antigos estão seguros e voltam ao desbloquear.|Без оплаченого періоду лишаються 5 вправ, останній день тренувань і одна страва на день. Старіші дані в безпеці й повернуться після розблокування.
isupn|Wybierz okres. Płatność jest jednorazowa, bez automatycznego odnawiania.|Choose a period. It's a one-off payment with no automatic renewal.|Wähle einen Zeitraum. Einmalige Zahlung ohne automatische Verlängerung.|Elige un período. Pago único, sin renovación automática.|Choisis une durée. Paiement unique, sans renouvellement automatique.|Scegli un periodo. Pagamento unico, senza rinnovo automatico.|Escolha um período. Pagamento único, sem renovação automática.|Обери період. Разова оплата без автоматичного поновлення.
pd30|30 dni|30 days|30 Tage|30 días|30 jours|30 giorni|30 dias|30 днів
pm3|3 miesiące|3 months|3 Monate|3 meses|3 mois|3 mesi|3 meses|3 місяці
pm6|6 miesięcy|6 months|6 Monate|6 meses|6 mois|6 mesi|6 meses|6 місяців
pm12|12 miesięcy|12 months|12 Monate|12 meses|12 mois|12 mesi|12 meses|12 місяців
ny|Szczęśliwego Nowego Roku|Happy New Year|Frohes neues Jahr|Feliz Año Nuevo|Bonne année|Felice anno nuovo|Feliz Ano Novo|З Новим роком
nyw|Dużo zdrowia, siły i wytrwałości w treningach!|Wishing you health, strength and plenty of great workouts!|Viel Gesundheit, Kraft und Ausdauer beim Training!|¡Salud, fuerza y constancia en tus entrenos!|Santé, force et persévérance dans tes séances !|Salute, forza e costanza negli allenamenti!|Saúde, força e persistência nos treinos!|Здоров'я, сили й наполегливості в тренуваннях!
nys|Do 31 grudnia pełna wersja 50% taniej.|The full version is 50% off until 31 December.|Bis 31. Dezember kostet die Vollversion 50 % weniger.|Hasta el 31 de diciembre, la versión completa al 50 %.|Jusqu'au 31 décembre, la version complète est à -50 %.|Fino al 31 dicembre la versione completa costa il 50% in meno.|Até 31 de dezembro, a versão completa custa menos 50%.|До 31 грудня повна версія на 50% дешевша.
ipay|Wpłać i odblokuj|Pay and unlock|Zahlen und freischalten|Pagar y desbloquear|Payer et débloquer|Paga e sblocca|Pagar e desbloquear|Оплатити й розблокувати
ver|Wersja|Version|Version|Versión|Version|Versione|Versão|Версія
lic|Model 3D: MakeHuman (CC0). Silnik 3D: three.js (MIT). Kroje: Sofia Sans (OFL).|3D model: MakeHuman (CC0). 3D engine: three.js (MIT). Fonts: Sofia Sans (OFL).|3D-Modell: MakeHuman (CC0). 3D-Engine: three.js (MIT). Schriften: Sofia Sans (OFL).|Modelo 3D: MakeHuman (CC0). Motor 3D: three.js (MIT). Fuentes: Sofia Sans (OFL).|Modèle 3D : MakeHuman (CC0). Moteur 3D : three.js (MIT). Polices : Sofia Sans (OFL).|Modello 3D: MakeHuman (CC0). Motore 3D: three.js (MIT). Font: Sofia Sans (OFL).|Modelo 3D: MakeHuman (CC0). Motor 3D: three.js (MIT). Tipos: Sofia Sans (OFL).|3D-модель: MakeHuman (CC0). 3D-рушій: three.js (MIT). Шрифти: Sofia Sans (OFL).
acc|Konto|Account|Konto|Cuenta|Compte|Account|Conta|Обліковий запис
login|Zaloguj się|Sign in|Anmelden|Iniciar sesión|Se connecter|Accedi|Iniciar sessão|Увійти
reg|Załóż konto|Create account|Konto erstellen|Crear cuenta|Créer un compte|Crea account|Criar conta|Створити акаунт
regn|7 dni pełnej wersji za darmo. Kod potwierdzający przyjdzie na e-mail.|7 days of the full version for free. We'll email you a confirmation code.|7 Tage Vollversion gratis. Der Bestätigungscode kommt per E-Mail.|7 días de versión completa gratis. Te enviaremos un código por correo.|7 jours de version complète offerts. Le code de confirmation arrive par e-mail.|7 giorni di versione completa gratis. Il codice di conferma arriva via e-mail.|7 dias da versão completa grátis. O código de confirmação chega por e-mail.|7 днів повної версії безкоштовно. Код підтвердження прийде на e-mail.
robot|Nie jestem robotem|I'm not a robot|Ich bin kein Roboter|No soy un robot|Je ne suis pas un robot|Non sono un robot|Não sou um robô|Я не робот
ecap|Zaznacz „Nie jestem robotem” i poczekaj na sprawdzenie.|Tick "I'm not a robot" and wait for the check.|Hake „Ich bin kein Roboter“ an und warte auf die Prüfung.|Marca «No soy un robot» y espera la comprobación.|Coche « Je ne suis pas un robot » et attends la vérification.|Spunta «Non sono un robot» e attendi la verifica.|Marque «Não sou um robô» e aguarde a verificação.|Познач «Я не робот» і зачекай на перевірку.
keep|Zapamiętaj mnie na 30 dni|Remember me for 30 days|30 Tage angemeldet bleiben|Recordarme durante 30 días|Se souvenir de moi 30 jours|Ricordami per 30 giorni|Lembrar-me durante 30 dias|Запам'ятати мене на 30 днів
strong|Hasło: min. 10 znaków, bez popularnych słów, ciągów typu 123456 i Twojego e-maila.|Password: at least 10 characters, no common words, sequences like 123456 or your email.|Passwort: mind. 10 Zeichen, keine gängigen Wörter, Folgen wie 123456 oder deine E-Mail.|Contraseña: mín. 10 caracteres, sin palabras comunes, series como 123456 ni tu correo.|Mot de passe : 10 caractères min., sans mots courants, suites comme 123456 ni ton e-mail.|Password: min. 10 caratteri, niente parole comuni, sequenze come 123456 o la tua e-mail.|Palavra-passe: mín. 10 caracteres, sem palavras comuns, sequências como 123456 ou o seu e-mail.|Пароль: від 10 символів, без поширених слів, рядів на кшталт 123456 і твого e-mail.
email|E-mail|Email|E-Mail|Correo|E-mail|E-mail|E-mail|E-mail
forgot|Nie pamiętam hasła|Forgot password|Passwort vergessen|He olvidado la contraseña|Mot de passe oublié|Password dimenticata|Esqueci-me da palavra-passe|Забув пароль
sendc|Wyślij kod|Send code|Code senden|Enviar código|Envoyer le code|Invia codice|Enviar código|Надіслати код
code6|Kod z e-maila (6 cyfr)|Code from the email (6 digits)|Code aus der E-Mail (6 Ziffern)|Código del correo (6 cifras)|Code reçu par e-mail (6 chiffres)|Codice dall'e-mail (6 cifre)|Código do e-mail (6 dígitos)|Код з листа (6 цифр)
coden|Kod wysłaliśmy na podany adres. Działa 10 minut. Sprawdź też spam.|We sent a code to your address. It works for 10 minutes. Check spam too.|Wir haben einen Code an deine Adresse geschickt. Er gilt 10 Minuten. Prüfe auch den Spam-Ordner.|Enviamos un código a tu dirección. Vale 10 minutos. Mira también en spam.|Un code a été envoyé à ton adresse. Il est valable 10 minutes. Vérifie aussi les spams.|Abbiamo inviato un codice al tuo indirizzo. Vale 10 minuti. Controlla anche lo spam.|Enviámos um código para o seu endereço. Vale 10 minutos. Veja também o spam.|Ми надіслали код на твою адресу. Він діє 10 хвилин. Перевір і спам.
pw2|Powtórz hasło|Repeat password|Passwort wiederholen|Repite la contraseña|Répète le mot de passe|Ripeti la password|Repita a palavra-passe|Повтори пароль
epw2|Hasła nie są takie same.|The passwords don't match.|Die Passwörter stimmen nicht überein.|Las contraseñas no coinciden.|Les mots de passe ne correspondent pas.|Le password non coincidono.|As palavras-passe não coincidem.|Паролі не збігаються.
vere|Potwierdź e-mail|Verify your email|E-Mail bestätigen|Verifica tu correo|Vérifie ton e-mail|Verifica l'e-mail|Verifique o e-mail|Підтверди e-mail
accok|Jeszcze jeden krok: wpisz kod weryfikacyjny.|One more step: enter the verification code.|Noch ein Schritt: Gib den Bestätigungscode ein.|Un paso más: escribe el código de verificación.|Encore une étape : saisis le code de vérification.|Ancora un passo: inserisci il codice di verifica.|Mais um passo: introduza o código de verificação.|Ще один крок: введи код підтвердження.
again|Wyślij nowy kod|Send a new code|Neuen Code senden|Enviar otro código|Envoyer un nouveau code|Invia un nuovo codice|Enviar novo código|Надіслати новий код
sent|Wysłaliśmy nowy kod.|We sent a new code.|Neuer Code wurde gesendet.|Hemos enviado otro código.|Un nouveau code a été envoyé.|Abbiamo inviato un nuovo codice.|Enviámos um novo código.|Новий код надіслано.
confirm|Potwierdź|Confirm|Bestätigen|Confirmar|Confirmer|Conferma|Confirmar|Підтвердити
newpw|Nowe hasło (min. 10 znaków)|New password (min. 10 characters)|Neues Passwort (mind. 10 Zeichen)|Nueva contraseña (mín. 10 caracteres)|Nouveau mot de passe (10 caractères min.)|Nuova password (min. 10 caratteri)|Nova palavra-passe (mín. 10 caracteres)|Новий пароль (від 10 символів)
oldpw|Obecne hasło|Current password|Aktuelles Passwort|Contraseña actual|Mot de passe actuel|Password attuale|Palavra-passe atual|Поточний пароль
chpw|Zmień hasło|Change password|Passwort ändern|Cambiar contraseña|Changer le mot de passe|Cambia password|Alterar palavra-passe|Змінити пароль
chpwok|Hasło konta zostało zmienione.|Your account password has been changed.|Dein Kontopasswort wurde geändert.|La contraseña de la cuenta ha cambiado.|Le mot de passe du compte a été changé.|La password dell'account è stata cambiata.|A palavra-passe da conta foi alterada.|Пароль облікового запису змінено.
logout|Wyloguj|Sign out|Abmelden|Cerrar sesión|Se déconnecter|Esci|Terminar sessão|Вийти
delacc|Usuń konto|Delete account|Konto löschen|Eliminar cuenta|Supprimer le compte|Elimina account|Eliminar conta|Видалити акаунт
delaccn|Konto i dostęp do pełnej wersji znikną na stałe. Treningi zostaną na tym urządzeniu.|Your account and full version access will be gone for good. Workouts stay on this device.|Konto und Vollversion sind dann endgültig weg. Trainings bleiben auf diesem Gerät.|La cuenta y la versión completa desaparecerán para siempre. Los entrenos se quedan en este dispositivo.|Le compte et la version complète disparaîtront définitivement. Les séances restent sur cet appareil.|L'account e la versione completa spariranno per sempre. Gli allenamenti restano su questo dispositivo.|A conta e a versão completa desaparecem para sempre. Os treinos ficam neste dispositivo.|Акаунт і повна версія зникнуть назавжди. Тренування залишаться на пристрої.
serial|Numer seryjny|Serial number|Seriennummer|Número de serie|Numéro de série|Numero di serie|Número de série|Серійний номер
gback|Wróć|Back|Zurück|Volver|Retour|Indietro|Voltar|Назад
elogin|Nieprawidłowy e-mail lub hasło.|Wrong email or password.|E-Mail oder Passwort falsch.|Correo o contraseña incorrectos.|E-mail ou mot de passe incorrect.|E-mail o password errati.|E-mail ou palavra-passe errados.|Неправильний e-mail або пароль.
ecode|Nieprawidłowy albo wygasły kod.|Wrong or expired code.|Code falsch oder abgelaufen.|Código incorrecto o caducado.|Code incorrect ou expiré.|Codice errato o scaduto.|Código errado ou expirado.|Неправильний або прострочений код.
elimit|Za dużo prób. Spróbuj później.|Too many attempts. Try again later.|Zu viele Versuche. Versuche es später.|Demasiados intentos. Prueba más tarde.|Trop d'essais. Réessaie plus tard.|Troppi tentativi. Riprova più tardi.|Demasiadas tentativas. Tente mais tarde.|Забагато спроб. Спробуй пізніше.
eemail|Wpisz poprawny adres e-mail.|Enter a valid email address.|Gib eine gültige E-Mail-Adresse ein.|Escribe un correo válido.|Saisis une adresse e-mail valide.|Inserisci un'e-mail valida.|Introduza um e-mail válido.|Введи правильний e-mail.
emailx|Nie udało się wysłać e-maila. Spróbuj później.|Couldn't send the email. Try again later.|E-Mail konnte nicht gesendet werden. Versuche es später.|No se pudo enviar el correo. Prueba más tarde.|Impossible d'envoyer l'e-mail. Réessaie plus tard.|Impossibile inviare l'e-mail. Riprova più tardi.|Não foi possível enviar o e-mail. Tente mais tarde.|Не вдалося надіслати лист. Спробуй пізніше.
eauth|Sesja wygasła. Zaloguj się ponownie.|Your session has expired. Sign in again.|Sitzung abgelaufen. Melde dich erneut an.|La sesión ha caducado. Inicia sesión de nuevo.|Session expirée. Reconnecte-toi.|Sessione scaduta. Accedi di nuovo.|A sessão expirou. Inicie sessão novamente.|Сеанс завершено. Увійди знову.
enet|Brak połączenia z serwerem. Sprawdź internet.|Can't reach the server. Check your connection.|Server nicht erreichbar. Prüfe die Verbindung.|No hay conexión con el servidor. Revisa internet.|Serveur injoignable. Vérifie ta connexion.|Server non raggiungibile. Controlla la connessione.|Sem ligação ao servidor. Verifique a internet.|Немає зв'язку із сервером. Перевір інтернет.
upd|Dostępna aktualizacja|Update available|Update verfügbar|Actualización disponible|Mise à jour disponible|Aggiornamento disponibile|Atualização disponível|Доступне оновлення
updn|Zainstalować nową wersję teraz? Twoje dane zostaną.|Install the new version now? Your data will stay.|Neue Version jetzt installieren? Deine Daten bleiben erhalten.|¿Instalar ahora la nueva versión? Tus datos se conservan.|Installer la nouvelle version maintenant ? Tes données sont conservées.|Installare ora la nuova versione? I tuoi dati restano.|Instalar a nova versão agora? Os seus dados mantêm-se.|Встановити нову версію зараз? Твої дані збережуться.
updc|Sprawdź aktualizacje|Check for updates|Nach Updates suchen|Buscar actualizaciones|Rechercher des mises à jour|Cerca aggiornamenti|Procurar atualizações|Перевірити оновлення
updno|Masz najnowszą wersję.|You have the latest version.|Du hast die neueste Version.|Tienes la última versión.|Tu as la dernière version.|Hai la versione più recente.|Tem a versão mais recente.|У тебе найновіша версія.
kit|Rodzaj treningu|Workout type|Trainingsart|Tipo de entreno|Type de séance|Tipo di allenamento|Tipo de treino|Тип тренування
kbody|Bez przyrządów|No equipment|Ohne Geräte|Sin material|Sans matériel|Senza attrezzi|Sem material|Без приладів
kdb|Z ciężarkami|Dumbbells|Kurzhanteln|Mancuernas|Haltères|Manubri|Halteres|З гантелями
kbb|Z gryfem sztangi|Barbell|Langhantel|Barra|Barre|Bilanciere|Barra com discos|З грифом штанги
krope|Ze sznurem|Rope|Springseil|Comba|Corde|Corda|Corda|Зі скакалкою
kstr|Rozciąganie|Stretching|Dehnen|Estiramientos|Étirements|Stretching|Alongamentos|Розтяжка
strn|Rozciągaj się powoli, bez bólu i bez sprężynowania. Oddychaj głęboko.|Stretch slowly, without pain or bouncing. Breathe deeply.|Dehne langsam, ohne Schmerz und ohne Wippen. Atme tief.|Estira despacio, sin dolor ni rebotes. Respira hondo.|Étire-toi lentement, sans douleur ni à-coups. Respire à fond.|Allungati lentamente, senza dolore né molleggi. Respira a fondo.|Alongue devagar, sem dor nem balanços. Respire fundo.|Розтягуйся повільно, без болю й ривків. Дихай глибоко.
kitn|Zacznij od małego ciężaru i zadbaj o wolne miejsce wokół siebie.|Start light and keep the space around you clear.|Beginne mit wenig Gewicht und halte den Platz um dich frei.|Empieza con poco peso y deja espacio libre a tu alrededor.|Commence léger et garde de l'espace autour de toi.|Inizia con poco peso e tieni libero lo spazio intorno.|Comece com pouco peso e mantenha espaço livre à volta.|Почни з малої ваги та звільни місце навколо себе.
seef|Zobacz filmik o pełnej wersji (15 s)|Watch the full version clip (15 s)|Clip zur Vollversion ansehen (15 s)|Ver vídeo de la versión completa (15 s)|Voir la vidéo de la version complète (15 s)|Guarda il video della versione completa (15 s)|Ver vídeo da versão completa (15 s)|Переглянути ролик про повну версію (15 с)
f0|Zobacz, co daje pełna wersja|See what the full version gives you|Das bringt dir die Vollversion|Mira lo que ofrece la versión completa|Découvre la version complète|Scopri cosa offre la versione completa|Vê o que a versão completa te dá|Подивись, що дає повна версія
f1|Świetna robota! Z pełną wersją zrobisz więcej|Great work! The full version takes you further|Stark! Mit der Vollversion geht noch mehr|¡Buen trabajo! Con la versión completa llegas más lejos|Bravo ! La version complète t'emmène plus loin|Ottimo lavoro! Con la versione completa fai di più|Bom trabalho! Com a versão completa vai mais longe|Чудова робота! З повною версією зробиш більше
f2|ćwiczeń z trenerem 3D|exercises with a 3D trainer|Übungen mit 3D-Trainer|ejercicios con entrenador 3D|exercices avec coach 3D|esercizi con allenatore 3D|exercícios com treinador 3D|вправ із 3D-тренером
f3|Ciężarki, gryf, sznur i rozciąganie|Dumbbells, barbell, rope and stretching|Hanteln, Stange, Seil und Dehnen|Mancuernas, barra, comba y estiramientos|Haltères, barre, corde et étirements|Manubri, bilanciere, corda e stretching|Halteres, barra, corda e alongamentos|Гантелі, гриф, скакалка й розтяжка
f4|Cała historia, wykresy i dieta bez limitu posiłków|Full history, charts and unlimited meals|Ganzer Verlauf, Diagramme und unbegrenzte Mahlzeiten|Todo el historial, gráficos y comidas sin límite|Historique complet, graphiques et repas illimités|Storico completo, grafici e pasti senza limiti|Histórico completo, gráficos e refeições sem limite|Уся історія, графіки та необмежені страви
f5|Pełna wersja od|Full version from|Vollversion ab|Versión completa desde|Version complète dès|Versione completa da|Versão completa desde|Повна версія від
file|Plik kopii|Backup file|Backup-Datei|Archivo|Fichier|File di backup|Ficheiro|Файл копії`;
const keys = Object.keys(LANGS), T = {}; for (const l of R.split('\n')) { const [k, ...v] = l.split('|'); T[k] = v }
export let lang = 'en', locale = 'en';
export function setLang(pref) { const list = navigator.languages?.length ? navigator.languages : [navigator.language || 'en']; const hit = list.find(l => keys.includes(l.slice(0, 2).toLowerCase())); lang = keys.includes(pref) ? pref : hit ? hit.slice(0, 2).toLowerCase() : 'en'; locale = list.find(l => l.slice(0, 2).toLowerCase() === lang) || lang; document.documentElement.lang = lang }
export const t = k => T[k]?.[keys.indexOf(lang)] ?? k;
export const ex = id => EXT[lang][id];
export const check = () => Object.entries(T).filter(([, v]) => v.length !== 8 || v.some(x => !x));
