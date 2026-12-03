/* Lern Stucks — Lernplattform
   Inhalte: COURSES (unten). Engine: Router, Skript-Leser, Karteikarten (Leitner), Quiz,
   Probeprüfung mit Notenschätzung, Lernplan, Suche. Fortschritt in localStorage. */

"use strict";

/* =====================================================================
   INHALTE
   Jedes Fach:
   { id, title, short, exam: "YYYY-MM-DD" (optional), intro,
     chapters: [{ id, title, html }],
     cards:    [{ q, a, ch }],          ch = Kapitel-id (optional)
     quiz:     [{ q, o: [..], a: index | [indizes] bei Mehrfachauswahl, e, ch, fixed? }] }
   ===================================================================== */

/* @@INHALT-START@@ */
/* ---------------------------------------------------------------------
   FACH 1 · Betriebssysteme, Rechnernetze und verteilte Systeme
   Quelle: Folien DSBINFOBRS01 (A. X. Haas) + Probeklausur
   --------------------------------------------------------------------- */
const BRS = {
  id: "brs",
  title: "Betriebssysteme, Rechnernetze und verteilte Systeme",
  short: "BRS",
  intro: "Klausur ohne Hilfsmittel. Die Probeklausur fragt fast nur Definitionen, Aufzählungen und Abläufe ab: Paging/Swapping, Prozesszustände, TLB, MACH, Windows-11-Kernel, Übertragungsmodi, Topologien und die Merkmale verteilter Systeme. Lerne Aufzählungen vollständig und mit je einem Satz Erklärung.",
  chapters: [
    {
      id: "grundlagen",
      title: "Rechner und Betriebssystem: Grundlagen",
      html: `
<p class="lede">Ein Betriebssystem verwaltet die Hardware und stellt Programmen eine einheitliche, sichere Schnittstelle bereit.</p>
<h3>Von-Neumann-Architektur</h3>
<p>Fast alle heutigen Rechner folgen dem Von-Neumann-Prinzip: Programm und Daten liegen im <strong>selben Speicher</strong> und werden über ein gemeinsames Bussystem transportiert.</p>
<table>
<tr><th>Komponente</th><th>Aufgabe</th></tr>
<tr><td>CPU: Rechenwerk (ALU)</td><td>führt arithmetische und logische Operationen aus</td></tr>
<tr><td>CPU: Steuerwerk</td><td>holt Befehle, dekodiert sie und steuert den Ablauf</td></tr>
<tr><td>Bussystem</td><td><strong>Adressbus</strong> (wohin), <strong>Datenbus</strong> (was), <strong>Steuerbus</strong> (wie: lesen/schreiben, Takt, Interrupts)</td></tr>
<tr><td>Hauptspeicher (RAM)</td><td>flüchtig: Inhalt geht beim Ausschalten verloren; hält Programme und Daten</td></tr>
<tr><td>Ein-/Ausgabe (I/O)</td><td>Verbindung zur Außenwelt: Tastatur, Bildschirm, Netz, Festplatte</td></tr>
</table>
<h3>Aufgaben eines Betriebssystems</h3>
<ul>
<li><strong>Prozessverwaltung</strong>: Programme starten, beenden, Rechenzeit zuteilen (Scheduling).</li>
<li><strong>Speicherverwaltung</strong>: Hauptspeicher zuteilen, virtuellen Speicher bereitstellen, Prozesse voneinander abschotten.</li>
<li><strong>Dateiverwaltung</strong>: Dateisysteme, Verzeichnisse, Zugriffsrechte.</li>
<li><strong>Geräteverwaltung</strong>: Treiber, Ein-/Ausgabe, Interrupts.</li>
<li><strong>Benutzer- und Rechteverwaltung, Sicherheit</strong>.</li>
<li><strong>Schnittstellen</strong>: Systemaufrufe (Syscalls) für Programme, Shell oder GUI für Menschen.</li>
</ul>
<h3>Kernel-Typen</h3>
<table>
<tr><th>Typ</th><th>Idee</th><th>Beispiele</th><th>Vor- / Nachteil</th></tr>
<tr><td><strong>Monolithisch</strong></td><td>alle Dienste (Treiber, Dateisystem, Netz) laufen im Kernel-Modus in einem Adressraum</td><td>Linux, klassisches UNIX</td><td>schnell; ein fehlerhafter Treiber kann das ganze System reißen</td></tr>
<tr><td><strong>Mikrokernel</strong></td><td>nur das Nötigste im Kernel (Speicher, Threads, IPC); Rest als Server-Prozesse im User-Modus</td><td>MINIX, MACH</td><td>robust und modular; langsamer durch viele Nachrichten (IPC)</td></tr>
<tr><td><strong>Hybrid</strong></td><td>Mikrokernel-Struktur, aber aus Leistungsgründen mehr Dienste im Kernel</td><td>Windows NT/10/11, macOS (XNU)</td><td>Kompromiss aus beiden</td></tr>
</table>
<div class="box box--exam"><p>Kernel-Typ ↔ Beispiel ist eine klassische Zuordnungsfrage: Linux = monolithisch, MINIX/MACH = Mikrokernel, Windows und macOS = hybrid.</p></div>
<h3>Kernel-Modus und User-Modus</h3>
<p>Der Prozessor kennt privilegierte Modi. Im <strong>Kernel-Modus</strong> darf Code alles (Hardware, gesamter Speicher). Anwendungen laufen im <strong>User-Modus</strong> und müssen den Kernel über <strong>Systemaufrufe</strong> um Dienste bitten. So kann ein abstürzendes Programm nicht das ganze System zerstören.</p>
`
    },
    {
      id: "speicher",
      title: "Speicherverwaltung: Paging, Swapping, TLB",
      html: `
<p class="lede">Jeder Prozess sieht einen eigenen, virtuellen Adressraum. Die MMU übersetzt virtuelle in physische Adressen.</p>
<h3>Virtueller und physischer Speicher</h3>
<ul>
<li><strong>Physische Adresse</strong>: echte Stelle im RAM.</li>
<li><strong>Virtuelle Adresse</strong>: Adresse, die der Prozess sieht. Jeder Prozess hat einen eigenen virtuellen Adressraum, der größer sein kann als der RAM.</li>
<li><strong>MMU</strong> (Memory Management Unit): Hardware-Baustein, der bei jedem Zugriff virtuelle in physische Adressen übersetzt und Zugriffsrechte prüft.</li>
<li><strong>Seiten (Pages)</strong>: der virtuelle Speicher ist in Blöcke fester Größe geteilt (laut Folien 4 KB bei 32 Bit, 4 MB bei 64 Bit). Die passenden Blöcke im RAM heißen <strong>Seitenrahmen (Frames)</strong>.</li>
<li><strong>Seitentabelle (Page Table)</strong>: pro Prozess; ordnet jeder virtuellen Seite einen Seitenrahmen zu oder vermerkt, dass die Seite ausgelagert ist.</li>
</ul>
<p>Eine virtuelle Adresse besteht aus <strong>Seitennummer</strong> (Index in die Seitentabelle) und <strong>Offset</strong> (Position innerhalb der Seite). Die MMU ersetzt die Seitennummer durch die Rahmennummer; der Offset bleibt gleich.</p>
<h3>Paging und Swapping</h3>
<table>
<tr><th></th><th>Paging</th><th>Swapping</th></tr>
<tr><td>Einheit</td><td>einzelne <strong>Seiten</strong> fester Größe</td><td><strong>ganzer Prozess</strong> (sein kompletter Speicher)</td></tr>
<tr><td>Ablauf</td><td><strong>Pagein</strong>: Seite von der Platte in den RAM; <strong>Pageout</strong>: selten genutzte Seite auf die Platte</td><td>Prozess wird vollständig in den Swap-Bereich ausgelagert und später wieder eingelagert</td></tr>
<tr><td>Wann</td><td>bei Bedarf (Demand Paging), feingranular, laufend</td><td>bei starkem Speichermangel, grob</td></tr>
<tr><td>Wirkung</td><td>Prozess läuft weiter, nur Teile fehlen im RAM</td><td>Prozess kann so lange nicht laufen</td></tr>
</table>
<p>Gemeinsam ist beiden: Sie nutzen einen Bereich auf dem Massenspeicher (Swap-Partition, Auslagerungsdatei, unter Windows <code>pagefile.sys</code>), damit mehr Speicher nutzbar ist, als RAM vorhanden ist. Wird zu viel ein- und ausgelagert, bricht die Leistung ein (<strong>Thrashing</strong>).</p>
<h3>Seitenfehler (Page Fault)</h3>
<ol>
<li>Prozess greift auf eine virtuelle Adresse zu, deren Seite nicht im RAM liegt.</li>
<li>Die MMU löst einen Seitenfehler (Interrupt) aus, das Betriebssystem übernimmt.</li>
<li>Das BS sucht einen freien Rahmen; gibt es keinen, lagert es eine Seite aus (Pageout).</li>
<li>Die benötigte Seite wird von der Platte geladen (Pagein), die Seitentabelle aktualisiert.</li>
<li>Der unterbrochene Befehl wird wiederholt.</li>
</ol>
<h3>TLB: Translation Lookaside Buffer</h3>
<p>Die Seitentabelle liegt selbst im RAM. Ohne Hilfe bräuchte jeder Speicherzugriff also einen zusätzlichen Zugriff auf die Tabelle. Der <strong>TLB</strong> ist ein kleiner, sehr schneller <strong>Cache in der MMU</strong>, der die zuletzt benutzten Übersetzungen virtuell → physisch speichert.</p>
<p><strong>Zweck:</strong> die Adressübersetzung beschleunigen, weil Programme meist dieselben Seiten wiederholt nutzen (Lokalität).</p>
<p><strong>Ablauf:</strong></p>
<ol>
<li>Die CPU erzeugt eine virtuelle Adresse; die MMU schaut zuerst im <strong>TLB</strong> nach.</li>
<li><strong>TLB-Treffer (Hit)</strong>: die physische Adresse steht sofort fest, der Zugriff erfolgt direkt.</li>
<li><strong>TLB-Fehlschlag (Miss)</strong>: die MMU liest die Seitentabelle im Speicher (Page Table Walk).</li>
<li>Die gefundene Übersetzung wird <strong>in den TLB eingetragen</strong> (ggf. ersetzt sie einen alten Eintrag) und die physische Adresse zurückgegeben.</li>
<li>Steht die Seite auch in der Seitentabelle nicht im RAM, folgt ein <strong>Seitenfehler</strong> (siehe oben).</li>
</ol>
<div class="box box--exam"><p>Probeklausur, 9 Punkte: „Wozu dient der TLB und in welcher Reihenfolge wird er genutzt?“ Nenne: Cache für Adressübersetzungen in der MMU → erst TLB, bei Treffer fertig → bei Fehlschlag Seitentabelle → Eintrag in TLB übernehmen → Adresse zurückgeben.</p></div>
<div class="box box--trap"><p>TLB ist <strong>kein</strong> Cache für Daten oder Befehle, sondern nur für Adressübersetzungen. Und: Paging lagert Seiten aus, Swapping ganze Prozesse.</p></div>
`
    },
    {
      id: "prozesse",
      title: "Prozesse und Threads",
      html: `
<p class="lede">Ein Prozess ist ein Programm in Ausführung: Code plus Daten plus Zustand (Register, Befehlszähler, Speicher, offene Dateien).</p>
<h3>Prozesszustände</h3>
<table>
<tr><th>Zustand</th><th>Bedeutung</th></tr>
<tr><td><strong>Neu</strong> (new)</td><td>Prozess wird gerade erzeugt</td></tr>
<tr><td><strong>Bereit</strong> (ready)</td><td>könnte rechnen, wartet nur auf die Zuteilung der CPU</td></tr>
<tr><td><strong>Aktiv / rechnend</strong> (running)</td><td>hat gerade die CPU und wird ausgeführt</td></tr>
<tr><td><strong>Wartend / blockiert</strong> (waiting)</td><td>wartet auf ein Ereignis, z. B. Ein-/Ausgabe, und kann auch mit CPU nicht weiterrechnen</td></tr>
<tr><td><strong>Beendet</strong> (terminated)</td><td>fertig; Ressourcen werden freigegeben</td></tr>
</table>
<p><strong>Übergänge</strong> während der Laufzeit:</p>
<ul>
<li>bereit → aktiv: der Scheduler teilt die CPU zu.</li>
<li>aktiv → bereit: Zeitscheibe abgelaufen oder ein höher priorisierter Prozess verdrängt ihn (präemptiv).</li>
<li>aktiv → wartend: der Prozess wartet auf I/O oder ein Ereignis.</li>
<li>wartend → bereit: das Ereignis ist eingetreten. <strong>Nie direkt</strong> wartend → aktiv.</li>
</ul>
<div class="box box--exam"><p>Probeklausur, 12 Punkte: „Nenne und erkläre die drei Zustände eines Prozesses während der Laufzeit.“ Gemeint sind <strong>bereit, aktiv (rechnend), wartend (blockiert)</strong>. Pro Zustand: Name, Bedeutung, wie man hinein und heraus kommt. Für volle Punkte zusätzlich die Übergänge nennen (oder skizzieren).</p></div>
<h3>Prozess und Thread</h3>
<table>
<tr><th></th><th>Prozess</th><th>Thread</th></tr>
<tr><td>Speicher</td><td>eigener Adressraum, von anderen Prozessen abgeschottet</td><td>teilt sich den Adressraum mit den anderen Threads seines Prozesses</td></tr>
<tr><td>Aufwand</td><td>Erzeugen und Umschalten teuer (schwergewichtig)</td><td>leichtgewichtig, schnell erzeugt und umgeschaltet</td></tr>
<tr><td>Kommunikation</td><td>nur über IPC (Pipes, Sockets, Shared Memory, Nachrichten)</td><td>direkt über gemeinsame Variablen; braucht Synchronisation</td></tr>
<tr><td>Fehler</td><td>Absturz betrifft nur diesen Prozess</td><td>ein fehlerhafter Thread kann den ganzen Prozess reißen</td></tr>
</table>
<p>Ein Prozess hat mindestens einen Thread. Jeder Thread hat eigenen Befehlszähler, eigene Register und einen eigenen Stack.</p>
<h3>Scheduling</h3>
<p>Der <strong>Scheduler</strong> entscheidet, welcher bereite Prozess als Nächstes die CPU bekommt. <strong>Präemptiv</strong> heißt: das BS kann einem Prozess die CPU entziehen (Zeitscheiben, Prioritäten). <strong>Kooperativ</strong> heißt: der Prozess gibt die CPU freiwillig ab. Moderne Systeme arbeiten präemptiv und prioritätsbasiert.</p>
`
    },
    {
      id: "unix",
      title: "UNIX und Linux",
      html: `
<p class="lede">UNIX prägt bis heute Linux, macOS, iOS und Android: „Alles ist eine Datei“, kleine Werkzeuge, die man kombiniert.</p>
<h3>Zeitleiste</h3>
<table>
<tr><th>Jahr</th><th>Ereignis</th></tr>
<tr><td>1960er</td><td><strong>Multics</strong> (MIT, General Electric, Bell Labs): Vorläufer von UNIX</td></tr>
<tr><td><strong>1969</strong></td><td>Beginn der UNIX-Entwicklung bei den <strong>Bell Labs</strong> (Ken Thompson, Dennis Ritchie)</td></tr>
<tr><td>1972/73</td><td>die Programmiersprache <strong>C</strong> entsteht für UNIX; UNIX wird in C neu geschrieben und dadurch portabel</td></tr>
<tr><td>ab 1977</td><td>BSD (Berkeley Software Distribution)</td></tr>
<tr><td>1985</td><td>X11 (X Window System, grafische Oberfläche); MACH-Kernel (Rashid, Tevanian, auf BSD-Basis)</td></tr>
<tr><td>1987</td><td><strong>MINIX</strong> von Andrew Tanenbaum (Lehr-Betriebssystem, Mikrokernel)</td></tr>
<tr><td>1990/91</td><td><strong>Linux</strong> von Linus Torvalds (monolithischer Kernel, inspiriert von MINIX)</td></tr>
<tr><td>1988 ff.</td><td><strong>POSIX</strong>: Standard für UNIX-kompatible Schnittstellen</td></tr>
</table>
<div class="box box--exam"><p>Probeklausur-MC: Vorläufer von UNIX = <strong>Multics</strong>. Beginn der UNIX-Entwicklung = <strong>1969</strong>. Suchbefehl in Texten = <strong>grep</strong>.</p></div>
<h3>UNIX-Philosophie</h3>
<ul>
<li>Jedes Programm macht <strong>eine Sache gut</strong>.</li>
<li>Programme arbeiten zusammen: Ausgabe des einen ist Eingabe des nächsten (Pipes).</li>
<li>Text als universelle Schnittstelle.</li>
<li><strong>Alles ist eine Datei</strong>: auch Geräte (<code>/dev</code>), Prozessinformationen (<code>/proc</code>) und Kernel-Parameter (<code>/sys</code>).</li>
</ul>
<h3>Verzeichnisbaum (Filesystem Hierarchy)</h3>
<table>
<tr><th>Verzeichnis</th><th>Inhalt</th></tr>
<tr><td><code>/</code></td><td>Wurzel; alles hängt hier, auch weitere Platten (mount)</td></tr>
<tr><td><code>/bin</code></td><td>grundlegende Befehle für alle Nutzer (ls, cp)</td></tr>
<tr><td><code>/sbin</code></td><td>Systembefehle für den Administrator</td></tr>
<tr><td><code>/lib</code></td><td>Bibliotheken, Kernel-Module</td></tr>
<tr><td><code>/dev</code></td><td>Gerätedateien (z. B. <code>/dev/sda</code>, <code>/dev/tty</code>)</td></tr>
<tr><td><code>/etc</code></td><td>Konfigurationsdateien</td></tr>
<tr><td><code>/proc</code></td><td>virtuell: Prozess- und Kernelinformationen</td></tr>
<tr><td><code>/sys</code></td><td>virtuell: Geräte und Kernel-Parameter</td></tr>
<tr><td><code>/boot</code></td><td>Kernel und Bootloader</td></tr>
<tr><td><code>/tmp</code></td><td>temporäre Dateien</td></tr>
<tr><td><code>/var</code></td><td>veränderliche Daten: Logs, Spool, Caches</td></tr>
<tr><td><code>/root</code></td><td>Home-Verzeichnis des Administrators</td></tr>
<tr><td><code>/home</code></td><td>Home-Verzeichnisse der Benutzer</td></tr>
</table>
<div class="box box--trap"><p>„Welches ist <strong>kein</strong> Standard-Wurzelverzeichnis?“ → <code>/tty</code>. tty ist ein Gerät und liegt als <code>/dev/tty</code> unter <code>/dev</code>. <code>/home</code>, <code>/sys</code>, <code>/dev</code> sind Standard.</p></div>
<h3>Inodes</h3>
<ul>
<li>Jede Datei hat genau eine <strong>Inode</strong> mit eindeutiger Nummer.</li>
<li>Die Inode speichert die <strong>Metadaten</strong>: Typ, Rechte, Besitzer, Größe, Zeitstempel, Verweise auf die Datenblöcke. <strong>Nicht</strong> den Dateinamen: der steht im Verzeichnis.</li>
<li>Die Anzahl der Inodes wird beim Anlegen des Dateisystems <strong>fest</strong> vergeben. Sind alle verbraucht (z. B. durch sehr viele kleine Dateien), ist das Dateisystem „voll“, obwohl noch Speicherplatz frei ist.</li>
</ul>
<h3>Dateisysteme</h3>
<p>UFS (klassisches UNIX), <strong>ext2/ext3/ext4</strong> (Linux; ab ext3 mit Journaling), <strong>XFS</strong> (große Dateien, hohe Leistung), <strong>Btrfs</strong> (Snapshots, Prüfsummen, Copy-on-Write); dazu die virtuellen Dateisysteme <code>/proc</code> und <code>/sys</code>.</p>
<h3>Wichtige Shell-Befehle</h3>
<table>
<tr><th>Befehl</th><th>Funktion</th></tr>
<tr><td><code>ls</code>, <code>cd</code>, <code>pwd</code></td><td>auflisten, Verzeichnis wechseln, aktuelles Verzeichnis anzeigen</td></tr>
<tr><td><code>mkdir</code>, <code>rmdir</code></td><td>Verzeichnis anlegen, leeres Verzeichnis löschen</td></tr>
<tr><td><code>cp</code>, <code>mv</code>, <code>rm</code></td><td>kopieren, verschieben/umbenennen, löschen</td></tr>
<tr><td><code>cat</code>, <code>less</code>, <code>head</code>, <code>tail</code></td><td>Datei ausgeben, seitenweise lesen, Anfang, Ende</td></tr>
<tr><td><code>grep</code></td><td>Textmuster in Dateien suchen</td></tr>
<tr><td><code>wc</code></td><td>Zeilen, Wörter, Zeichen zählen</td></tr>
<tr><td><code>vi</code></td><td>Texteditor</td></tr>
<tr><td><code>man</code></td><td>Handbuchseite eines Befehls</td></tr>
<tr><td><code>ps</code>, <code>kill</code></td><td>Prozesse anzeigen, Signal senden/beenden</td></tr>
<tr><td><code>&amp;</code>, <code>fg</code></td><td>Befehl im Hintergrund starten, in den Vordergrund holen</td></tr>
</table>
<h3>Ein- und Ausgabeumlenkung</h3>
<p>Jeder Prozess hat drei Standardkanäle: <strong>stdin = 0</strong>, <strong>stdout = 1</strong>, <strong>stderr = 2</strong>.</p>
<ul>
<li><code>befehl &gt; datei</code>: Ausgabe in Datei (überschreibt); <code>&gt;&gt;</code> hängt an.</li>
<li><code>befehl &lt; datei</code>: Eingabe aus Datei.</li>
<li><code>befehl 2&gt; fehler.txt</code>: Fehlerausgabe umlenken.</li>
<li><code>befehl1 | befehl2</code>: Pipe, Ausgabe von 1 wird Eingabe von 2, z. B. <code>ps | grep firefox</code>.</li>
</ul>
`
    },
    {
      id: "macwin",
      title: "macOS, iOS und Windows",
      html: `
<p class="lede">macOS und Windows nutzen beide Hybridkernel, kommen aber aus ganz verschiedenen Linien.</p>
<h3>Apple: Zeitleiste</h3>
<p>1984 Mac OS (erster Macintosh) · 1985 MACH-Kernel an der Carnegie Mellon University (Rashid, Tevanian) · NeXTSTEP · 2000 <strong>Darwin</strong> (offener Unterbau) · 2001 <strong>Mac OS X</strong> · 2007 <strong>iOS</strong>.</p>
<h3>XNU: der Kernel von macOS und iOS</h3>
<p>XNU („X is Not Unix“) ist ein <strong>Hybridkernel</strong> aus drei Teilen:</p>
<table>
<tr><th>Teil</th><th>Aufgaben</th></tr>
<tr><td><strong>Mach</strong></td><td>virtuelle Speicherverwaltung, Thread-Scheduling, Interprozesskommunikation über <strong>Mach-Nachrichten (Ports)</strong>, Synchronisation, Timer, Interrupts</td></tr>
<tr><td><strong>BSD</strong></td><td>UNIX-Prozessmodell, POSIX-Systemaufrufe, virtuelles Dateisystem (VFS), Netzwerk-Stack, Benutzer- und Rechteverwaltung, Sicherheit</td></tr>
<tr><td><strong>I/O Kit</strong></td><td>objektorientiertes Treiber-Framework in eingeschränktem C++</td></tr>
</table>
<h3>MACH-Kernel</h3>
<ul>
<li>Ab <strong>1985</strong> an der Carnegie Mellon University von <strong>Richard Rashid und Avie Tevanian</strong> entwickelt, anfangs auf BSD-Basis.</li>
<li>Klassischer <strong>Mikrokernel</strong>: nur Grundfunktionen im Kernel, alles andere in Servern im User-Modus.</li>
<li><strong>Aufgaben</strong>: virtueller Speicher, Verwaltung von Tasks und Threads, Scheduling, IPC per Nachrichten über Ports, Synchronisation.</li>
<li>Abstraktionen: <strong>Task</strong> (Ressourcencontainer mit Adressraum), <strong>Thread</strong> (Ausführungseinheit), <strong>Port</strong> (Kommunikationskanal), <strong>Message</strong>.</li>
<li><strong>Eigenschaft</strong>: Mach selbst kennt <strong>keine Dateien und keine UNIX-Prozesse</strong>; das liefert die BSD-Schicht darüber.</li>
<li>Basis von NeXTSTEP und damit von XNU (macOS, iOS).</li>
</ul>
<div class="box box--exam"><p>Probeklausur, 8 Punkte: „Aufgaben und Eigenschaften des MACH-Kernels.“ Aufgaben: Speicher, Threads/Scheduling, IPC über Nachrichten, Synchronisation. Eigenschaften: Mikrokernel, modular, kennt keine Dateien/Prozesse im UNIX-Sinn, Grundlage von XNU.</p></div>
<h3>iOS-Sicherheit</h3>
<ul>
<li><strong>Keine Kernel-Erweiterungen</strong> durch Dritte.</li>
<li><strong>KASLR</strong>: zufällige Lage des Kernels im Speicher.</li>
<li><strong>PAC</strong> (Pointer Authentication Codes): signierte Zeiger gegen Speicher-Angriffe.</li>
<li><strong>AMFI</strong>: erzwingt Code-Signaturen.</li>
<li><strong>Jetsam</strong> statt Swap: bei Speichermangel werden Apps beendet statt ausgelagert.</li>
<li><strong>Secure Enclave</strong>: getrennter Sicherheitsprozessor für Schlüssel und Biometrie.</li>
</ul>
<h3>Microsoft: Zeitleiste</h3>
<p>1981 <strong>MS-DOS</strong> (Tim Paterson, ähnlich CP/M) · 1985 Windows 1.0 (Aufsatz auf DOS) · 1993 <strong>Windows NT 3.1</strong> (neuer Kernel, Ideen aus <strong>VMS</strong>, Dave Cutler) · 2000 Windows 2000 (NT-Linie) · danach XP, 7, 10, 11, alle auf NT-Basis.</p>
<h3>Windows-Architektur</h3>
<ul>
<li><strong>Kernel-Modus</strong>: HAL (Hardware Abstraction Layer: versteckt Hardware-Unterschiede), NT-Kernel (Scheduling, Interrupts), Executive (Speicher, Prozesse, I/O, Sicherheit), Gerätetreiber.</li>
<li><strong>User-Modus</strong>: Subsysteme, Systemdienste, Anwendungen.</li>
</ul>
<h3>Die 4 Eigenschaften des Windows-11-Kernels</h3>
<ol>
<li><strong>Hybrides Design</strong>: Mikrokernel-Struktur, aber Treiber und viele Dienste laufen aus Leistungsgründen im Kernel-Modus.</li>
<li><strong>Präemptives, prioritätsbasiertes Scheduling</strong> mit <strong>32 Prioritätsstufen</strong> und Unterstützung für Mehrprozessorsysteme (<strong>SMP</strong>).</li>
<li><strong>Nur 64 Bit</strong>: Windows 11 gibt es nicht mehr als 32-Bit-Version.</li>
<li><strong>Kernel-Sicherheit</strong>: hardwaregestützter Stapelschutz (gegen Return-Oriented Programming), Kernisolierung und Speicherintegrität (virtualisierungsbasierte Sicherheit).</li>
</ol>
<div class="box box--exam"><p>Probeklausur, 12 Punkte: genau diese vier. Pro Punkt einen erklärenden Satz schreiben.</p></div>
<h3>Windows-Dateisysteme</h3>
<table>
<tr><th>System</th><th>Merkmale</th></tr>
<tr><td><strong>NTFS</strong></td><td>Standard; Journaling, Zugriffsrechte (ACLs), Verschlüsselung (EFS), Kompression, große Dateien</td></tr>
<tr><td><strong>FAT32</strong></td><td>alt, sehr kompatibel; max. <strong>4 GB pro Datei</strong>, keine Rechte</td></tr>
<tr><td><strong>exFAT</strong></td><td>für USB-Sticks/SD-Karten; große Dateien, kompatibel, keine Rechte</td></tr>
<tr><td><strong>ReFS</strong></td><td>Resilient File System für Server: Integritätsprüfung, sehr große Volumes</td></tr>
</table>
`
    },
    {
      id: "mobil",
      title: "Mobile Betriebssysteme und Android",
      html: `
<p class="lede">Mobile Betriebssysteme müssen mit wenig Energie, Touch-Bedienung, Sensoren und ständigem Funkwechsel klarkommen.</p>
<h3>Besonderheiten mobiler Betriebssysteme</h3>
<ul>
<li>Energieverwaltung hat höchste Priorität.</li>
<li>Touch, Sensoren (GPS, Lage, Kamera), Mobilfunk.</li>
<li>Apps in <strong>Sandboxes</strong>, Rechte pro App.</li>
<li>Verteilung über App-Stores.</li>
</ul>
<h3>Android</h3>
<p>2003/2004 von <strong>Andy Rubin</strong> gegründet, 2005 von Google gekauft. Basis ist der <strong>Linux-Kernel</strong>.</p>
<p><strong>Schichten von unten nach oben:</strong></p>
<ol>
<li><strong>Linux-Kernel</strong>: Treiber, Speicher, Prozesse, Energie, Sicherheit.</li>
<li><strong>Native C/C++-Bibliotheken</strong> (z. B. SQLite, OpenGL) und die <strong>Android Runtime (ART)</strong>, die App-Code ausführt.</li>
<li><strong>Application Framework</strong>: Java/Kotlin-APIs (Activity Manager, Benachrichtigungen, Content Provider).</li>
<li><strong>Apps</strong>.</li>
</ol>
<p><strong>Eigenschaften von Android:</strong> Open Source (AOSP), Linux-Basis, jede App in eigener Sandbox (eigener Linux-Benutzer), stark anpassbar durch Hersteller, großes Ökosystem (Play Store), läuft auf vielen Geräteklassen (Handy, Tablet, TV, Auto, Uhr).</p>
`
    },
    {
      id: "netze",
      title: "Rechnernetze: Grundlagen, Übertragung, Topologien",
      html: `
<p class="lede">Ein Rechnernetz verbindet selbstständige Rechner, damit sie Daten austauschen und Ressourcen gemeinsam nutzen.</p>
<h3>Kodierung auf drei Ebenen</h3>
<ul>
<li><strong>Quellenkodierung</strong>: Daten verdichten, Redundanz entfernen (Kompression).</li>
<li><strong>Kanalkodierung</strong>: gezielt Redundanz hinzufügen, um Übertragungsfehler zu erkennen oder zu korrigieren.</li>
<li><strong>Leitungskodierung</strong>: Bits in physikalische Signale umsetzen (Spannung, Licht, Funk).</li>
</ul>
<h3>Datenrate und Bandbreite</h3>
<p><strong>Datenrate</strong> in <strong>bit/s</strong>: wie viele Bits pro Sekunde übertragen werden. <strong>Bandbreite</strong> in <strong>Hertz</strong>: der Frequenzbereich, den ein Kanal nutzen kann. Mehr Bandbreite ermöglicht eine höhere Datenrate, beides ist aber nicht dasselbe.</p>
<h3>Die 4 Übertragungsmodi</h3>
<table>
<tr><th>Modus</th><th>Erklärung</th><th>Beispiel</th></tr>
<tr><td><strong>Simplex</strong></td><td>nur in <strong>eine</strong> Richtung</td><td>Radio, Fernsehen</td></tr>
<tr><td><strong>Halbduplex</strong></td><td>beide Richtungen, aber <strong>abwechselnd</strong></td><td>Funkgerät (Walkie-Talkie)</td></tr>
<tr><td><strong>Vollduplex</strong></td><td>beide Richtungen <strong>gleichzeitig</strong></td><td>Telefon, Ethernet mit Switch</td></tr>
<tr><td><strong>Multiplex</strong></td><td>mehrere Verbindungen teilen sich <strong>ein</strong> Medium</td><td>Raummultiplex (getrennte Leitungen), Frequenzmultiplex (verschiedene Frequenzen), Wellenlängenmultiplex (verschiedene Lichtfarben im Glasfaser), Zeitmultiplex (Zeitschlitze)</td></tr>
</table>
<div class="box box--exam"><p>Probeklausur, 12 Punkte: die vier Modi nennen und erklären. Zu Multiplex die Varianten (Raum, Frequenz, Wellenlänge, Zeit) nennen, das bringt die vollen Punkte.</p></div>
<h3>Topologien</h3>
<table>
<tr><th>Topologie</th><th>Aufbau</th><th>Vorteile</th><th>Nachteile</th></tr>
<tr><td><strong>Bus</strong></td><td>alle Stationen an <strong>einem gemeinsamen Kabel</strong></td><td>einfach, wenig Kabel, billig</td><td>nur <strong>einer darf gleichzeitig senden</strong> (Zugriffsverfahren nötig, z. B. CSMA/CD); jede Nachricht erreicht alle (Broadcast); Kabelbruch legt alles lahm</td></tr>
<tr><td><strong>Ring</strong></td><td>jede Station mit genau zwei Nachbarn, geschlossener Kreis</td><td>gerechter Zugriff (Token), keine Kollisionen, gut planbar</td><td>Daten laufen von Station zu Station; fällt eine Station aus, ist der Ring unterbrochen (außer Doppelring)</td></tr>
<tr><td><strong>Stern</strong></td><td>alle an einem zentralen Knoten (Switch)</td><td>Ausfall einer Station stört andere nicht, leicht erweiterbar</td><td>zentraler Knoten ist Single Point of Failure</td></tr>
<tr><td><strong>Baum</strong></td><td>hierarchisch verbundene Sterne über Uplinks</td><td>gut strukturierbar, große Netze</td><td>Ausfall eines oberen Knotens trennt ganze Äste</td></tr>
<tr><td><strong>Vermascht</strong></td><td>viele Knoten mehrfach verbunden, dynamisches Routing</td><td>Redundanz, ausfallsicher (Internet, WAN)</td><td>aufwendig</td></tr>
<tr><td><strong>Vollvermascht</strong></td><td>jeder mit jedem: n·(n−1)/2 Leitungen</td><td>maximal ausfallsicher</td><td>sehr teuer, schlecht skalierbar</td></tr>
</table>
<div class="box box--exam"><p>Probeklausur, 12 Punkte: Bus und Ring beschreiben. Schreibe pro Topologie: Aufbau, wie Daten fließen, Zugriffsregel, je zwei Vor- und Nachteile. Eine kleine Skizze bringt zusätzlich Sicherheit.</p></div>
`
    },
    {
      id: "osi",
      title: "OSI, TCP/IP und das Internet",
      html: `
<p class="lede">Schichtenmodelle teilen Kommunikation in Aufgaben auf. Jede Schicht nutzt die darunter und bietet der darüber einen Dienst.</p>
<h3>Die 7 OSI-Schichten</h3>
<p class="caption">Eselsbrücke von unten: „<strong>P</strong>lease <strong>D</strong>o <strong>N</strong>ot <strong>T</strong>hrow <strong>S</strong>ausage <strong>P</strong>izza <strong>A</strong>way“</p>
<table>
<tr><th>Nr.</th><th>Schicht</th><th>Aufgabe</th><th>Beispiele / Geräte</th></tr>
<tr><td>7</td><td>Anwendung (Application)</td><td>Dienste für Anwendungen</td><td>HTTP, DNS, FTP, SMTP</td></tr>
<tr><td>6</td><td>Darstellung (Presentation)</td><td>Format, Kodierung, Verschlüsselung, Kompression</td><td>TLS, JPEG, ASCII</td></tr>
<tr><td>5</td><td>Sitzung (Session)</td><td>Sitzungen auf- und abbauen, synchronisieren</td><td>NetBIOS, RPC, Sockets</td></tr>
<tr><td>4</td><td>Transport</td><td>Ende-zu-Ende zwischen Prozessen, Ports, Zuverlässigkeit</td><td>TCP, UDP</td></tr>
<tr><td>3</td><td>Vermittlung (Network)</td><td>logische Adressierung, Wegwahl (Routing)</td><td>IP, ICMP, <strong>Router</strong></td></tr>
<tr><td>2</td><td>Sicherung (Data Link)</td><td>Rahmen, MAC-Adressen, Fehlererkennung im lokalen Netz</td><td>Ethernet, <strong>Switch</strong>, Bridge</td></tr>
<tr><td>1</td><td>Bitübertragung (Physical)</td><td>Bits als Signale über das Medium</td><td>Kabel, <strong>Hub</strong>, Repeater</td></tr>
</table>
<div class="box box--trap"><p>Hub = Schicht 1 (verteilt nur Signale), Switch = Schicht 2 (MAC-Adressen), Router = Schicht 3 (IP-Adressen). TLS wird auf den Folien der Darstellungsschicht zugeordnet.</p></div>
<h3>TCP/IP-Modell (4 Schichten)</h3>
<table>
<tr><th>TCP/IP</th><th>entspricht OSI</th><th>Protokolle</th></tr>
<tr><td>Anwendung</td><td>5–7</td><td>HTTP, SMTP, DNS, DHCP</td></tr>
<tr><td>Transport</td><td>4</td><td>TCP, UDP</td></tr>
<tr><td>Internet</td><td>3</td><td>IP, ICMP</td></tr>
<tr><td>Netzzugang</td><td>1–2</td><td>Ethernet, WLAN</td></tr>
</table>
<h3>Geschichte des Internets</h3>
<ul>
<li><strong>29.10.1969</strong>: erste ARPANET-Übertragung von der UCLA zum SRI (Stanford). Gesendet werden sollte „LOGIN“, an kam nur „<strong>LO</strong>“, dann stürzte das System ab.</li>
<li>Dezember 1969: UCSB und die University of Utah kommen hinzu (4 Knoten).</li>
<li>1971: erste E-Mail (Ray Tomlinson, das @-Zeichen).</li>
<li>1973/74: Entwurf von <strong>TCP/IP</strong> (Cerf, Kahn); 1983 Umstellung des ARPANET auf TCP/IP.</li>
</ul>
<h3>IP und TCP</h3>
<ul>
<li><strong>IP</strong> ist <strong>verbindungslos</strong> und unzuverlässig: es adressiert und leitet Pakete weiter, garantiert aber weder Ankunft noch Reihenfolge.</li>
<li><strong>TCP</strong> ist <strong>verbindungsorientiert</strong> und zuverlässig. Funktionen: Segmentierung der Daten, Verbindungsauf- und -abbau, Fehlerbehandlung durch Bestätigungen und Wiederholung (<strong>ARQ</strong>), Reihenfolge, <strong>Flusskontrolle</strong> (Fenster), Adressierung von Anwendungen über <strong>Ports</strong>.</li>
<li><strong>UDP</strong> ist verbindungslos, ohne Bestätigungen, dafür schnell (Streaming, DNS, Spiele).</li>
</ul>
<p><strong>Drei-Wege-Handschlag</strong> (TCP-Verbindungsaufbau): Client → <code>SYN</code> → Server · Server → <code>SYN-ACK</code> → Client · Client → <code>ACK</code> → Server. Danach ist die Verbindung offen.</p>
<h3>Adressen</h3>
<ul>
<li><strong>IPv4</strong>: 32 Bit, ca. 4,3 Milliarden Adressen (2³²). Schreibweise 192.168.1.10.
  <ul><li><code>127.0.0.0/8</code>: Loopback (der eigene Rechner, 127.0.0.1 = localhost).</li>
  <li><code>192.168.0.0/16</code> (dazu 10.0.0.0/8, 172.16.0.0/12): private Netze, nicht im Internet geroutet.</li>
  <li><strong>NAT</strong>: der Router übersetzt viele private Adressen auf eine öffentliche; Notlösung gegen Adressknappheit.</li></ul></li>
<li><strong>IPv6</strong>: 128 Bit, praktisch unbegrenzt viele Adressen, wieder echte <strong>Ende-zu-Ende</strong>-Adressierung ohne NAT. <strong>Nicht kompatibel</strong> zu IPv4, daher Übergangstechniken wie Dual Stack oder Tunnel (6to4, Relay-Bereich <code>192.88.99.0/24</code>).</li>
<li><strong>ARP</strong> (IPv4) bzw. <strong>NDP</strong> (IPv6): ermittelt zur IP-Adresse die MAC-Adresse im lokalen Netz.</li>
</ul>
<h3>DHCP und DNS</h3>
<ul>
<li><strong>DHCP</strong>: vergibt automatisch IP-Adresse, Netzmaske, Gateway und DNS-Server aus einem <strong>Adresspool</strong>. Client-Server-Prinzip; über <strong>Relays</strong> auch netzübergreifend. Ablauf: Discover, Offer, Request, Acknowledge.</li>
<li><strong>DNS</strong>: übersetzt Namen in IP-Adressen. <strong>Dezentral und hierarchisch</strong>: Root → Top-Level-Domain (.de) → Domain → Host. Ein vollständiger Name heißt <strong>FQDN</strong> (z. B. www.iu.de.).</li>
</ul>
`
    },
    {
      id: "sicherheit",
      title: "IT-Sicherheit im Alltag",
      html: `
<p class="lede">Sicherheit betrifft Nutzer und Entwickler gleichermaßen.</p>
<h3>Für Nutzer</h3>
<ul>
<li>Starke, unterschiedliche Passwörter, am besten mit Passwort-Manager.</li>
<li><strong>Zwei-Faktor-Authentisierung</strong> (Wissen + Besitz oder Biometrie).</li>
<li>Updates zeitnah einspielen.</li>
<li><strong>Phishing</strong> erkennen: Absender, Links, Druck und Dringlichkeit prüfen.</li>
<li>Firewall und Virenschutz aktiv, Backups.</li>
</ul>
<h3>Für Entwickler und Gestalter</h3>
<ul>
<li><strong>Security by Design</strong>: Sicherheit von Anfang an einplanen, nicht nachrüsten.</li>
<li>Privacy by Default, minimale Rechte, Eingaben prüfen.</li>
<li><strong>Keine Dark Patterns</strong>: Oberflächen, die Nutzer zu ungewollten Entscheidungen drängen, sind unethisch und oft rechtswidrig.</li>
</ul>
`
    },
    {
      id: "verteilt",
      title: "Verteilte Systeme: Merkmale, Synchronisation, Kommunikation",
      html: `
<p class="lede">Ein verteiltes System ist eine Menge unabhängiger Rechner, die sich für den Nutzer wie ein einziges, zusammenhängendes System darstellt.</p>
<p>Beispiel <strong>verteilte Anwendung</strong>: ein Online-Shop mit Webserver, Anwendungsserver, Datenbank, Zahlungsdienst und Lagerverwaltung auf verschiedenen Rechnern.</p>
<h3>Die 4 Hauptmerkmale</h3>
<table>
<tr><th>Merkmal</th><th>Erklärung</th></tr>
<tr><td><strong>Skalierbarkeit</strong></td><td>das System kann durch weitere Rechner mit wachsender Last mitwachsen, ohne neu gebaut zu werden</td></tr>
<tr><td><strong>Nebenläufigkeit</strong></td><td>viele Komponenten arbeiten gleichzeitig und greifen parallel auf gemeinsame Ressourcen zu; das erfordert Synchronisation</td></tr>
<tr><td><strong>Fehlertoleranz</strong></td><td>fällt ein Teil aus, arbeitet das System weiter (Redundanz, Replikation)</td></tr>
<tr><td><strong>Transparenz</strong></td><td>die Verteilung bleibt verborgen: Nutzer sehen nicht, wo Daten liegen oder welcher Rechner antwortet (Orts-, Zugriffs-, Replikations-, Fehlertransparenz)</td></tr>
</table>
<div class="box box--exam"><p>Probeklausur, 9 Punkte: genau diese vier. Merkhilfe <strong>S-N-F-T</strong>: „Schnelle Netze fallen tief“.</p></div>
<h3>Synchronisation</h3>
<ul>
<li><strong>Mutex</strong> (mutual exclusion): genau <strong>ein</strong> Prozess darf in den kritischen Abschnitt.</li>
<li><strong>Semaphor</strong>: Zähler; erlaubt <strong>n gleichzeitige</strong> Zugriffe (ein Mutex ist ein Semaphor mit n = 1).</li>
<li><strong>Deadlock</strong>: zwei oder mehr Prozesse warten zyklisch aufeinander und kommen nie weiter (A hat X und will Y, B hat Y und will X).</li>
<li><strong>Token Passing</strong>: nur wer das Token hat, darf zugreifen.</li>
<li><strong>Barriere</strong>: alle Prozesse warten an einem Punkt, bis alle angekommen sind.</li>
<li><strong>Transaktionen</strong> mit <strong>Rollback</strong>; Eigenschaften <strong>ACID</strong>: Atomarität (ganz oder gar nicht), Konsistenz, Isolation, Dauerhaftigkeit.</li>
</ul>
<h3>Kommunikationsmodelle</h3>
<table>
<tr><th>Gegensatzpaar</th><th>Erklärung</th></tr>
<tr><td>Nachrichtenaustausch ↔ verteilter gemeinsamer Speicher (DSM)</td><td>explizite Nachrichten senden/empfangen ↔ so tun, als gäbe es einen gemeinsamen Speicher</td></tr>
<tr><td>synchron ↔ asynchron</td><td>Sender wartet auf Antwort ↔ Sender macht sofort weiter</td></tr>
<tr><td>blockierend ↔ nicht blockierend</td><td>Aufruf kehrt erst nach Abschluss zurück (Ergebnis per Polling oder Interrupt) ↔ Aufruf kehrt sofort zurück und liefert ein Handle, über das man später nachfragt</td></tr>
<tr><td>Client-Server ↔ Peer-to-Peer</td><td>feste Rollen, zentraler Server ↔ alle Knoten gleichberechtigt</td></tr>
</table>
<p><strong>RPC</strong> (Remote Procedure Call): eine Funktion auf einem entfernten Rechner wird aufgerufen, als wäre sie lokal. <strong>MPI</strong> (Message Passing Interface): Standard für Nachrichtenaustausch im Hochleistungsrechnen.</p>
`
    },
    {
      id: "soa",
      title: "SOA, Microservices, Cloud und verteilte Transaktionen",
      html: `
<h3>Serviceorientierte Architektur (SOA)</h3>
<ul>
<li>Anwendungen bestehen aus <strong>lose gekoppelten Diensten</strong> mit klaren Schnittstellen.</li>
<li>Ziel: <strong>Wiederverwendung</strong> und Flexibilität.</li>
<li>Dienste werden in einem Verzeichnis veröffentlicht und gefunden (<strong>UDDI</strong>).</li>
<li>Technik: Enterprise Service Bus (ESB), SOAP, REST.</li>
</ul>
<h3>Web Services</h3>
<p>Dienste für die <strong>Maschine-zu-Maschine-Kommunikation</strong> über das Web, <strong>plattformunabhängig</strong>, identifiziert über eine <strong>URI</strong>, meist mit XML/SOAP oder JSON/REST.</p>
<h3>Microservices</h3>
<ul>
<li>viele kleine, <strong>unabhängig deploybare</strong> Dienste, je ein fachlicher Zweck,</li>
<li><strong>lose gekoppelt</strong>, kommunizieren über APIs (meist REST oder Messaging),</li>
<li><strong>freie Technologiewahl</strong> pro Dienst,</li>
<li>jeder Dienst gehört einem <strong>kleinen Team</strong>.</li>
</ul>
<h3>Cloud Computing</h3>
<p>Rechenleistung, Speicher und Software als Dienst über das Netz: <strong>ortsunabhängiger Zugriff</strong>, gemeinsam genutzte Ressourcen, <strong>elastisch skalierbar</strong>, Abrechnung nach Verbrauch.</p>
<table>
<tr><th>Modell</th><th>Anbieter stellt</th><th>Beispiel</th></tr>
<tr><td><strong>IaaS</strong></td><td>virtuelle Rechner, Netz, Speicher</td><td>AWS EC2</td></tr>
<tr><td><strong>PaaS</strong></td><td>Plattform zum Entwickeln und Betreiben</td><td>Google App Engine, Heroku</td></tr>
<tr><td><strong>SaaS</strong></td><td>fertige Anwendung</td><td>Microsoft 365, Gmail</td></tr>
</table>
<h3>Verteilte Transaktionen</h3>
<ul>
<li><strong>Zwei-Phasen-Commit (2PC, XA)</strong>: Phase 1 „Prepare“: der Koordinator fragt alle Teilnehmer, ob sie committen können. Phase 2 „Commit/Abort“: nur wenn alle zustimmen, wird überall committet. Problem: fällt der Koordinator aus, <strong>blockieren</strong> die Teilnehmer.</li>
<li><strong>Konsensverfahren</strong>: <strong>Paxos</strong>, <strong>Raft</strong>: Mehrheit einigt sich, toleriert Ausfälle.</li>
<li><strong>Saga</strong>: Folge lokaler Transaktionen; bei Fehlern machen <strong>Kompensationsschritte</strong> die bisherigen rückgängig. Ergebnis: <strong>Eventual Consistency</strong>.</li>
<li><strong>CAP-Theorem</strong>: bei einer Netzwerkpartition muss man zwischen Konsistenz (C) und Verfügbarkeit (A) wählen; alle drei (C, A, P) zugleich geht nicht.</li>
<li>Probleme: unzuverlässiges Netz, Blockieren, Skalierbarkeit.</li>
</ul>
<h3>Hochleistungsrechnen (HPC-Cluster)</h3>
<ul>
<li><strong>Speedup</strong> = Laufzeit mit 1 Prozessor ÷ Laufzeit mit p Prozessoren.</li>
<li><strong>Starke Skalierung</strong>: feste Problemgröße, mehr Prozessoren → kürzere Laufzeit?</li>
<li><strong>Schwache Skalierung</strong>: Problemgröße wächst mit der Prozessorzahl → bleibt die Laufzeit gleich?</li>
<li>Kommunikation zwischen Knoten über <strong>MPI</strong>.</li>
</ul>
`
    },
    {
      id: "mobilcomp",
      title: "Mobile Computing, Funk, VPN und Kerberos",
      html: `
<h3>Bestandteile des Mobile Computing</h3>
<p><strong>Hardware</strong> (Endgeräte, Sensoren), <strong>Kommunikation</strong> (Funknetze, Protokolle), <strong>Software</strong> (mobile BS, Apps).</p>
<h3>Modulation</h3>
<table>
<tr><th>Verfahren</th><th>verändert wird</th></tr>
<tr><td><strong>ASK</strong> (Amplitude Shift Keying)</td><td>die Amplitude (Stärke)</td></tr>
<tr><td><strong>FSK</strong> (Frequency Shift Keying)</td><td>die Frequenz</td></tr>
<tr><td><strong>PSK</strong> (Phase Shift Keying)</td><td>die Phase</td></tr>
</table>
<h3>Protokolle im mobilen Umfeld</h3>
<ul>
<li><strong>DHCP</strong> für automatische Adressen beim Netzwechsel.</li>
<li><strong>Mobile IP</strong>: Gerät behält eine feste <strong>Heimatadresse</strong> und bekommt im fremden Netz eine temporäre <strong>Care-of-Adresse</strong>; der Home Agent leitet Pakete weiter.</li>
<li><strong>UDP</strong>, <strong>RTP</strong> (Echtzeitdaten), <strong>RTCP</strong> (Kontrolle zu RTP), <strong>RTSP</strong> (Steuerung von Streams: Play, Pause).</li>
</ul>
<h3>Funktechnologien im Vergleich</h3>
<table>
<tr><th>Technik</th><th>Reichweite</th><th>Datenrate</th><th>Einsatz</th></tr>
<tr><td>NFC</td><td>ca. 10 cm</td><td>sehr gering</td><td>Bezahlen, Zutritt</td></tr>
<tr><td>Bluetooth</td><td>10–100 m</td><td>gering bis mittel</td><td>Kopfhörer, Wearables</td></tr>
<tr><td>WLAN</td><td>30–100 m</td><td>sehr hoch</td><td>Heim- und Büronetz</td></tr>
<tr><td>LoRaWAN / NB-IoT</td><td>2–15 km</td><td>sehr gering</td><td>IoT-Sensoren, sparsam</td></tr>
<tr><td>4G / 5G</td><td>mehrere km pro Zelle</td><td>hoch</td><td>Mobilfunk</td></tr>
<tr><td>Satellit</td><td>global</td><td>mittel bis hoch</td><td>abgelegene Gebiete</td></tr>
</table>
<h3>Sicherheit mobil</h3>
<p>Authentisierung, Verschlüsselung der Funkstrecke, <strong>VPN</strong>, Gerätesicherheit (Sperre, Fernlöschung), Schutz vor <strong>Bewegungsprofilen</strong>.</p>
<h3>VPN-Arten</h3>
<ul>
<li><strong>Site-to-Site</strong>: verbindet zwei Standorte (Netze) über einen Tunnel.</li>
<li><strong>End-to-Site</strong> (Remote Access): ein einzelnes Gerät verbindet sich mit dem Firmennetz.</li>
<li><strong>End-to-End</strong>: zwei einzelne Geräte direkt verschlüsselt.</li>
</ul>
<h3>Kerberos</h3>
<ul>
<li>Authentisierungsprotokoll, in den <strong>1980ern am MIT</strong> entwickelt; Standard in Windows-Domänen (Active Directory).</li>
<li><strong>Drei Parteien</strong>: Client, Dienst (Server) und das <strong>KDC</strong> (Key Distribution Center) als vertrauenswürdige dritte Instanz.</li>
<li>Das KDC besteht aus dem <strong>AS</strong> (Authentication Server), der nach der Anmeldung ein <strong>TGT</strong> (Ticket Granting Ticket) ausstellt, und dem <strong>TGS</strong> (Ticket Granting Server), der mit dem TGT <strong>Service-Tickets</strong> für einzelne Dienste ausgibt.</li>
<li>Vorteil: <strong>Single Sign-on</strong>, das Passwort wird nie über das Netz geschickt.</li>
</ul>
`
    },
    {
      id: "probeklausur",
      title: "Probeklausur: Musterlösungen",
      html: `
<p class="lede">So würde eine volle Punktzahl aussehen. Erst selbst schriftlich beantworten, dann vergleichen.</p>
<h3>Aufgabe 1 · Multiple Choice</h3>
<ul>
<li>Kein Standard-Wurzelverzeichnis: <strong>/tty</strong> (liegt unter /dev).</li>
<li>Vorläufer von UNIX: <strong>Multics</strong>.</li>
<li>Befehl zum Suchen von Text: <strong>grep</strong>.</li>
<li>Beginn der UNIX-Entwicklung: <strong>1969</strong>.</li>
</ul>
<h3>Aufgabe 2 · Paging und Swapping (8 P.)</h3>
<p>Beide Verfahren lagern Speicherinhalte aus dem RAM auf einen Massenspeicher aus, damit mehr Speicher genutzt werden kann, als physisch vorhanden ist. Beim <strong>Paging</strong> wird der virtuelle Speicher in Seiten fester Größe (z. B. 4 KB) aufgeteilt; einzelne Seiten werden bei Bedarf eingelagert (Pagein) oder ausgelagert (Pageout). Ein Zugriff auf eine ausgelagerte Seite löst einen Seitenfehler aus. Der Prozess kann weiterlaufen, auch wenn nur Teile im RAM liegen. Beim <strong>Swapping</strong> wird der komplette Speicher eines Prozesses in den Swap-Bereich ausgelagert; der Prozess kann erst weiterlaufen, wenn er wieder vollständig eingelagert ist. Paging ist feingranular und Standard; Swapping ist grob und wird bei starkem Speichermangel genutzt. Zu häufiges Aus- und Einlagern führt zu Thrashing.</p>
<h3>Aufgabe 3 · Drei Prozesszustände (12 P.)</h3>
<ul>
<li><strong>Bereit</strong>: der Prozess hat alle Ressourcen außer der CPU und wartet in der Bereit-Warteschlange auf die Zuteilung durch den Scheduler.</li>
<li><strong>Aktiv (rechnend)</strong>: der Prozess besitzt die CPU und wird ausgeführt. Auf einem Kern ist immer nur ein Prozess aktiv. Er verlässt den Zustand, wenn die Zeitscheibe abläuft oder er verdrängt wird (→ bereit) oder wenn er auf ein Ereignis wartet (→ wartend).</li>
<li><strong>Wartend (blockiert)</strong>: der Prozess wartet auf ein Ereignis wie das Ende einer Ein-/Ausgabe und könnte selbst mit CPU nicht weiterrechnen. Tritt das Ereignis ein, wechselt er nach bereit, nicht direkt nach aktiv.</li>
</ul>
<h3>Aufgabe 4 · TLB (9 P.)</h3>
<p>Der Translation Lookaside Buffer ist ein kleiner, schneller Cache in der MMU, der die zuletzt genutzten Übersetzungen von virtuellen Seitennummern in physische Rahmennummern speichert. Er spart den zusätzlichen Speicherzugriff auf die Seitentabelle. Reihenfolge: (1) MMU sucht die Seitennummer im TLB. (2) Treffer: physische Adresse sofort bilden (Rahmennummer + Offset). (3) Fehlschlag: Seitentabelle im Hauptspeicher lesen. (4) Übersetzung in den TLB eintragen, ggf. alten Eintrag verdrängen. (5) Physische Adresse zurückgeben; ist die Seite nicht im RAM, Seitenfehler auslösen.</p>
<h3>Aufgabe 5 · MACH-Kernel (8 P.)</h3>
<p>MACH ist ein Mikrokernel, ab 1985 an der Carnegie Mellon University (Rashid, Tevanian) entwickelt. <strong>Aufgaben</strong>: Verwaltung des virtuellen Speichers, Verwaltung und Scheduling von Tasks und Threads, Interprozesskommunikation über Nachrichten an Ports, Synchronisation. <strong>Eigenschaften</strong>: nur minimale Funktionen im Kernel; Dateisystem, Netz und UNIX-Prozessmodell liefern Server bzw. in XNU die BSD-Schicht; Mach kennt keine Dateien; modular und portabel; Grundlage des XNU-Kernels von macOS und iOS.</p>
<h3>Aufgabe 6 · Windows-11-Kernel (12 P.)</h3>
<ol>
<li><strong>Hybrid</strong>: Mikrokernel-Aufbau, aber Treiber und Dienste im Kernel-Modus für mehr Leistung.</li>
<li><strong>Präemptives, prioritätsbasiertes Scheduling</strong> mit 32 Prioritätsstufen, Mehrprozessorunterstützung (SMP).</li>
<li><strong>Nur 64 Bit</strong>.</li>
<li><strong>Kernel-Sicherheit</strong>: hardwaregestützter Stapelschutz gegen ROP-Angriffe, Kernisolierung, Speicherintegrität.</li>
</ol>
<h3>Aufgabe 7 · Übertragungsmodi (12 P.)</h3>
<p>Simplex (eine Richtung, z. B. Radio) · Halbduplex (beide Richtungen abwechselnd, z. B. Funkgerät) · Vollduplex (beide gleichzeitig, z. B. Telefon) · Multiplex (mehrere Signale teilen ein Medium: Raum-, Frequenz-, Wellenlängen-, Zeitmultiplex).</p>
<h3>Aufgabe 8 · Bus und Ring (12 P.)</h3>
<p><strong>Bus</strong>: alle Stationen hängen an einem gemeinsamen Übertragungskanal. Jede gesendete Nachricht erreicht alle (Broadcast); der Empfänger erkennt seine Adresse. Es darf immer nur eine Station senden, daher ist ein Zugriffsverfahren nötig (z. B. CSMA/CD). Vorteile: günstig, einfach, wenig Kabel. Nachteile: Kollisionen, Leistung sinkt mit der Teilnehmerzahl, ein Kabelbruch legt das Netz lahm.<br><strong>Ring</strong>: jede Station ist mit genau zwei Nachbarn verbunden; die Daten laufen in einer Richtung von Station zu Station, jede leitet weiter (aktiver Repeater). Zugriff z. B. über Token Passing, dadurch kollisionsfrei und gerecht. Nachteile: Ausfall einer Station oder Leitung unterbricht den Ring (Abhilfe: Doppelring), Erweiterung erfordert Unterbrechung.</p>
<h3>Aufgabe 9 · Merkmale verteilter Systeme (9 P.)</h3>
<p>Skalierbarkeit · Nebenläufigkeit · Fehlertoleranz · Transparenz (jeweils mit einem erklärenden Satz, siehe Kapitel „Verteilte Systeme“).</p>
`
    }
  ],
  cards: [
    { ch: "grundlagen", q: "Welche vier Komponenten hat die Von-Neumann-Architektur?", a: "CPU (Rechenwerk + Steuerwerk), Bussystem, Hauptspeicher (RAM), Ein-/Ausgabe." },
    { ch: "grundlagen", q: "Welche drei Leitungen hat das Bussystem?", a: "Adressbus (wohin), Datenbus (was), Steuerbus (wie: lesen/schreiben, Takt, Interrupt)." },
    { ch: "grundlagen", q: "Was unterscheidet Rechenwerk und Steuerwerk?", a: "Rechenwerk (ALU) rechnet und vergleicht. Steuerwerk holt und dekodiert Befehle und steuert den Ablauf." },
    { ch: "grundlagen", q: "Nenne die Hauptaufgaben eines Betriebssystems.", a: "Prozess-, Speicher-, Datei- und Geräteverwaltung, Benutzer/Rechte/Sicherheit, Schnittstellen (Syscalls, Shell/GUI)." },
    { ch: "grundlagen", q: "Monolithischer Kernel: Idee und Beispiel?", a: "Alle Dienste laufen im Kernel-Modus in einem Adressraum. Schnell, aber fehleranfällig. Beispiel: Linux, UNIX." },
    { ch: "grundlagen", q: "Mikrokernel: Idee und Beispiele?", a: "Nur Speicher, Threads und IPC im Kernel, Rest als Server im User-Modus. Robust, aber langsamer. MINIX, MACH." },
    { ch: "grundlagen", q: "Welche Systeme haben einen Hybridkernel?", a: "Windows NT/10/11 und macOS/iOS (XNU)." },
    { ch: "speicher", q: "Was macht die MMU?", a: "Übersetzt bei jedem Zugriff virtuelle in physische Adressen und prüft die Zugriffsrechte." },
    { ch: "speicher", q: "Woraus besteht eine virtuelle Adresse?", a: "Seitennummer (Index in die Seitentabelle) + Offset (Position innerhalb der Seite)." },
    { ch: "speicher", q: "Paging in einem Satz?", a: "Einzelne Seiten fester Größe werden bei Bedarf zwischen RAM und Platte verschoben (Pagein/Pageout)." },
    { ch: "speicher", q: "Swapping in einem Satz?", a: "Der komplette Speicher eines Prozesses wird ausgelagert; der Prozess läuft erst nach dem Einlagern weiter." },
    { ch: "speicher", q: "Was ist ein Seitenfehler (Page Fault)?", a: "Zugriff auf eine Seite, die nicht im RAM liegt. Die MMU löst einen Interrupt aus, das BS lädt die Seite nach und wiederholt den Befehl." },
    { ch: "speicher", q: "Was ist Thrashing?", a: "Das System ist fast nur noch mit Ein- und Auslagern beschäftigt; die Leistung bricht ein." },
    { ch: "speicher", q: "Wozu dient der TLB?", a: "Cache in der MMU für die zuletzt genutzten Adressübersetzungen. Spart den Zugriff auf die Seitentabelle im RAM." },
    { ch: "speicher", q: "Ablauf der TLB-Nutzung?", a: "1. Im TLB suchen. 2. Treffer → Adresse sofort. 3. Fehlschlag → Seitentabelle lesen. 4. Eintrag in TLB übernehmen. 5. Adresse zurückgeben (ggf. Seitenfehler)." },
    { ch: "speicher", q: "Seitengröße laut Folien?", a: "4 KB bei 32 Bit, 4 MB bei 64 Bit." },
    { ch: "prozesse", q: "Die drei Prozesszustände während der Laufzeit?", a: "Bereit (wartet auf CPU), aktiv/rechnend (hat CPU), wartend/blockiert (wartet auf Ereignis, z. B. I/O)." },
    { ch: "prozesse", q: "Alle fünf Prozesszustände?", a: "Neu, bereit, aktiv, wartend, beendet." },
    { ch: "prozesse", q: "Wohin wechselt ein wartender Prozess, wenn sein Ereignis eintritt?", a: "Nach bereit, nie direkt nach aktiv." },
    { ch: "prozesse", q: "Wann wechselt ein Prozess von aktiv nach bereit?", a: "Wenn die Zeitscheibe abläuft oder ein höher priorisierter Prozess ihn verdrängt (präemptiv)." },
    { ch: "prozesse", q: "Prozess vs. Thread: drei Unterschiede?", a: "Prozess: eigener Adressraum, teuer, Kommunikation per IPC. Thread: teilt Adressraum, leichtgewichtig, Kommunikation über gemeinsame Variablen." },
    { ch: "prozesse", q: "Präemptiv vs. kooperativ?", a: "Präemptiv: BS kann die CPU entziehen. Kooperativ: Prozess gibt die CPU freiwillig ab." },
    { ch: "unix", q: "Vorläufer von UNIX?", a: "Multics." },
    { ch: "unix", q: "Wann und wo begann die UNIX-Entwicklung?", a: "1969 bei den Bell Labs (Thompson, Ritchie)." },
    { ch: "unix", q: "Welche Programmiersprache entstand für UNIX?", a: "C (Anfang der 1970er), dadurch wurde UNIX portabel." },
    { ch: "unix", q: "MINIX: wer, wann, welcher Kernel?", a: "Andrew Tanenbaum, 1987, Mikrokernel, Lehrsystem." },
    { ch: "unix", q: "Linux: wer, wann, welcher Kernel?", a: "Linus Torvalds, 1990/91, monolithischer Kernel." },
    { ch: "unix", q: "Was ist POSIX?", a: "Standard für UNIX-kompatible Betriebssystem-Schnittstellen." },
    { ch: "unix", q: "Kernsätze der UNIX-Philosophie?", a: "Ein Programm macht eine Sache gut; Programme kombinieren (Pipes); Text als Schnittstelle; alles ist eine Datei." },
    { ch: "unix", q: "Was liegt in /etc, /var, /dev, /proc?", a: "/etc Konfiguration · /var veränderliche Daten, Logs · /dev Gerätedateien · /proc Prozess- und Kernelinfos (virtuell)." },
    { ch: "unix", q: "/bin vs. /sbin?", a: "/bin: Grundbefehle für alle. /sbin: Systembefehle für den Administrator." },
    { ch: "unix", q: "Ist /tty ein Standard-Wurzelverzeichnis?", a: "Nein. tty ist ein Gerät und liegt unter /dev/tty." },
    { ch: "unix", q: "Was speichert eine Inode, was nicht?", a: "Metadaten (Typ, Rechte, Besitzer, Größe, Zeiten, Blockverweise). Nicht den Dateinamen, der steht im Verzeichnis." },
    { ch: "unix", q: "Warum kann ein Dateisystem voll sein, obwohl Platz frei ist?", a: "Die Anzahl der Inodes ist fest. Sind alle vergeben (viele kleine Dateien), können keine Dateien mehr angelegt werden." },
    { ch: "unix", q: "Nummern von stdin, stdout, stderr?", a: "0, 1, 2." },
    { ch: "unix", q: "Was bewirken >, >>, <, 2>, | ?", a: "> Ausgabe in Datei (überschreiben), >> anhängen, < Eingabe aus Datei, 2> Fehlerausgabe umlenken, | Pipe zum nächsten Befehl." },
    { ch: "unix", q: "Befehl zum Durchsuchen von Text?", a: "grep." },
    { ch: "unix", q: "Was machen head, tail, wc, less?", a: "Anfang zeigen, Ende zeigen, Zeilen/Wörter/Zeichen zählen, seitenweise lesen." },
    { ch: "unix", q: "Wie startet man einen Befehl im Hintergrund und holt ihn zurück?", a: "Mit & am Ende starten, mit fg in den Vordergrund holen." },
    { ch: "macwin", q: "Aus welchen drei Teilen besteht XNU?", a: "Mach (Speicher, Threads, IPC), BSD (Prozesse, VFS, Netz, Rechte, Syscalls), I/O Kit (Treiber in eingeschränktem C++)." },
    { ch: "macwin", q: "MACH-Kernel: Aufgaben?", a: "Virtueller Speicher, Tasks/Threads und Scheduling, IPC über Mach-Nachrichten an Ports, Synchronisation." },
    { ch: "macwin", q: "MACH-Kernel: Eigenschaften?", a: "Mikrokernel (1985, CMU, Rashid/Tevanian, BSD-Basis), modular, kennt keine Dateien oder UNIX-Prozesse, Basis von XNU." },
    { ch: "macwin", q: "Was ist Jetsam unter iOS?", a: "Statt Swap: bei Speichermangel werden Apps beendet." },
    { ch: "macwin", q: "Nenne vier iOS-Sicherheitsmerkmale.", a: "Keine Kernel-Erweiterungen, KASLR, PAC, AMFI (Code-Signatur), Secure Enclave." },
    { ch: "macwin", q: "Die 4 Eigenschaften des Windows-11-Kernels?", a: "Hybrid · präemptives prioritätsbasiertes Scheduling (32 Stufen, SMP) · nur 64 Bit · Kernel-Sicherheit (Stapelschutz gegen ROP, Kernisolierung, Speicherintegrität)." },
    { ch: "macwin", q: "Worauf basiert Windows NT 3.1 (1993)?", a: "Auf Ideen aus VMS (Dave Cutler)." },
    { ch: "macwin", q: "MS-DOS: wann, wer, ähnlich wem?", a: "1981, Tim Paterson, ähnlich CP/M." },
    { ch: "macwin", q: "Was macht die HAL?", a: "Hardware Abstraction Layer: versteckt Hardware-Unterschiede vor dem restlichen Windows-Kernel." },
    { ch: "macwin", q: "Grenze von FAT32?", a: "Maximal 4 GB pro Datei, keine Zugriffsrechte." },
    { ch: "macwin", q: "Was kann NTFS?", a: "Journaling, Zugriffsrechte (ACLs), Verschlüsselung (EFS), Kompression, große Dateien." },
    { ch: "mobil", q: "Die vier Schichten von Android (unten → oben)?", a: "Linux-Kernel · native C/C++-Bibliotheken + ART · Application Framework · Apps." },
    { ch: "mobil", q: "Eigenschaften von Android?", a: "Open Source (AOSP), Linux-Basis, App-Sandboxing, anpassbar, großes Ökosystem, viele Geräteklassen." },
    { ch: "netze", q: "Quellen-, Kanal-, Leitungskodierung?", a: "Quelle: komprimieren. Kanal: Redundanz für Fehlererkennung. Leitung: Bits in physikalische Signale." },
    { ch: "netze", q: "Datenrate vs. Bandbreite?", a: "Datenrate in bit/s (Bits pro Sekunde). Bandbreite in Hz (nutzbarer Frequenzbereich)." },
    { ch: "netze", q: "Die 4 Übertragungsmodi?", a: "Simplex (eine Richtung), Halbduplex (abwechselnd), Vollduplex (gleichzeitig), Multiplex (mehrere teilen ein Medium)." },
    { ch: "netze", q: "Arten des Multiplexing?", a: "Raum-, Frequenz-, Wellenlängen- und Zeitmultiplex." },
    { ch: "netze", q: "Bus-Topologie: Merkmale?", a: "Ein gemeinsamer Kanal, nur einer sendet gleichzeitig, Broadcast an alle, Zugriffsverfahren nötig (CSMA/CD), Kabelbruch legt alles lahm." },
    { ch: "netze", q: "Ring-Topologie: Merkmale?", a: "Jede Station hat zwei Nachbarn, Daten laufen von Station zu Station, Token Passing, kollisionsfrei; Ausfall unterbricht den Ring." },
    { ch: "netze", q: "Stern vs. Baum?", a: "Stern: alle an einem Switch. Baum: hierarchisch verbundene Sterne über Uplinks." },
    { ch: "netze", q: "Leitungen bei vollvermaschtem Netz mit n Knoten?", a: "n·(n−1)/2." },
    { ch: "osi", q: "Die 7 OSI-Schichten von unten?", a: "Bitübertragung, Sicherung, Vermittlung, Transport, Sitzung, Darstellung, Anwendung." },
    { ch: "osi", q: "Auf welcher Schicht arbeiten Hub, Switch, Router?", a: "Hub 1, Switch 2, Router 3." },
    { ch: "osi", q: "TCP und UDP: welche Schicht?", a: "Transportschicht (4)." },
    { ch: "osi", q: "Die 4 Schichten des TCP/IP-Modells?", a: "Netzzugang, Internet, Transport, Anwendung." },
    { ch: "osi", q: "Erste ARPANET-Übertragung?", a: "29.10.1969 von UCLA zum SRI; nur „LO“ kam an." },
    { ch: "osi", q: "IP vs. TCP?", a: "IP: verbindungslos, unzuverlässig. TCP: verbindungsorientiert, zuverlässig." },
    { ch: "osi", q: "Funktionen von TCP?", a: "Segmentierung, Verbindungsverwaltung, Fehlerbehandlung (ARQ), Flusskontrolle, Ports." },
    { ch: "osi", q: "Drei-Wege-Handschlag?", a: "SYN → SYN-ACK → ACK." },
    { ch: "osi", q: "IPv4: Bitlänge und Adressanzahl?", a: "32 Bit, ca. 4,3 Milliarden." },
    { ch: "osi", q: "Wofür steht 127.0.0.0/8, wofür 192.168.0.0/16?", a: "Loopback (eigener Rechner) bzw. privates Netz." },
    { ch: "osi", q: "Was macht NAT?", a: "Übersetzt viele private Adressen auf eine öffentliche Adresse." },
    { ch: "osi", q: "IPv6: Länge und Besonderheit?", a: "128 Bit, Ende-zu-Ende ohne NAT, nicht kompatibel zu IPv4." },
    { ch: "osi", q: "Was machen ARP und NDP?", a: "Ermitteln die MAC-Adresse zu einer IP-Adresse (ARP bei IPv4, NDP bei IPv6)." },
    { ch: "osi", q: "Was liefert DHCP?", a: "IP-Adresse, Netzmaske, Gateway, DNS-Server aus einem Pool; über Relays auch netzübergreifend." },
    { ch: "osi", q: "Wie ist DNS aufgebaut?", a: "Dezentral und hierarchisch: Root → TLD → Domain → Host; vollständiger Name = FQDN." },
    { ch: "sicherheit", q: "Was ist Security by Design?", a: "Sicherheit von Anfang an in Entwurf und Entwicklung einplanen statt nachzurüsten." },
    { ch: "sicherheit", q: "Was sind Dark Patterns?", a: "Oberflächen, die Nutzer zu ungewollten Entscheidungen drängen." },
    { ch: "verteilt", q: "Definition verteiltes System?", a: "Unabhängige Rechner, die sich dem Nutzer als ein zusammenhängendes System darstellen." },
    { ch: "verteilt", q: "Die 4 Hauptmerkmale verteilter Systeme?", a: "Skalierbarkeit, Nebenläufigkeit, Fehlertoleranz, Transparenz." },
    { ch: "verteilt", q: "Mutex vs. Semaphor?", a: "Mutex: genau ein Zugriff. Semaphor: Zähler, n gleichzeitige Zugriffe." },
    { ch: "verteilt", q: "Was ist ein Deadlock?", a: "Prozesse warten zyklisch auf Ressourcen, die der jeweils andere hält; keiner kommt weiter." },
    { ch: "verteilt", q: "Was bedeutet ACID?", a: "Atomarität, Konsistenz, Isolation, Dauerhaftigkeit." },
    { ch: "verteilt", q: "Blockierend vs. nicht blockierend?", a: "Blockierend: Aufruf kehrt nach Abschluss zurück (Polling/Interrupt). Nicht blockierend: kehrt sofort zurück mit Handle." },
    { ch: "verteilt", q: "Was ist RPC, was ist MPI?", a: "RPC: entfernte Funktion wie lokal aufrufen. MPI: Standard für Nachrichtenaustausch im HPC." },
    { ch: "soa", q: "Kernideen von SOA?", a: "Lose gekoppelte, wiederverwendbare Dienste mit klaren Schnittstellen; Verzeichnis UDDI; ESB, SOAP, REST." },
    { ch: "soa", q: "Merkmale von Microservices?", a: "Klein, unabhängig deploybar, lose gekoppelt, freie Technologiewahl, kleine Teams." },
    { ch: "soa", q: "IaaS, PaaS, SaaS?", a: "Infrastruktur (VMs), Plattform (Laufzeitumgebung), fertige Software." },
    { ch: "soa", q: "Zwei-Phasen-Commit: Phasen und Schwäche?", a: "Prepare, dann Commit/Abort. Fällt der Koordinator aus, blockieren die Teilnehmer." },
    { ch: "soa", q: "Was ist eine Saga?", a: "Folge lokaler Transaktionen mit Kompensationsschritten bei Fehlern; eventual consistency." },
    { ch: "soa", q: "CAP-Theorem?", a: "Bei Netzpartition muss man zwischen Konsistenz und Verfügbarkeit wählen." },
    { ch: "soa", q: "Starke vs. schwache Skalierung?", a: "Stark: feste Problemgröße, mehr Prozessoren. Schwach: Problemgröße wächst mit Prozessorzahl." },
    { ch: "mobilcomp", q: "ASK, FSK, PSK?", a: "Ändern Amplitude, Frequenz bzw. Phase." },
    { ch: "mobilcomp", q: "Wie funktioniert Mobile IP?", a: "Feste Heimatadresse + temporäre Care-of-Adresse im Fremdnetz; Home Agent leitet weiter." },
    { ch: "mobilcomp", q: "RTP, RTCP, RTSP?", a: "RTP Echtzeitdaten, RTCP Kontrolle dazu, RTSP Steuerung von Streams." },
    { ch: "mobilcomp", q: "Reichweite NFC, Bluetooth, WLAN, LoRaWAN?", a: "10 cm · 10–100 m · 30–100 m · 2–15 km." },
    { ch: "mobilcomp", q: "Die drei VPN-Arten?", a: "Site-to-Site, End-to-Site (Remote Access), End-to-End." },
    { ch: "mobilcomp", q: "Kerberos: Parteien und Tickets?", a: "Client, Dienst, KDC. AS stellt das TGT aus, TGS gibt damit Service-Tickets." }
  ],
  quiz: [
    { ch: "unix", q: "Welches ist <strong>kein</strong> Standard-Wurzelverzeichnis unter Linux?", o: ["/home", "/sys", "/tty", "/dev"], a: 2, e: "tty ist ein Terminal-Gerät und liegt als /dev/tty unter /dev. (Probeklausur)" },
    { ch: "unix", q: "Welches System gilt als Vorläufer von UNIX?", o: ["MINIX", "Multics", "CP/M", "VMS"], a: 1, e: "Multics (MIT, GE, Bell Labs) ging UNIX voraus. MINIX kam 1987, CP/M war Vorbild von MS-DOS, VMS von Windows NT. (Probeklausur)" },
    { ch: "unix", q: "Mit welchem Befehl durchsucht man Dateien nach einem Textmuster?", o: ["find", "grep", "wc", "less"], a: 1, e: "grep sucht Muster in Text. find sucht Dateien nach Name/Eigenschaften. (Probeklausur)" },
    { ch: "unix", q: "Wann begann die Entwicklung von UNIX?", o: ["1965", "1969", "1973", "1981"], a: 1, e: "1969 bei den Bell Labs. 1973 wurde UNIX in C neu geschrieben, 1981 kam MS-DOS. (Probeklausur)" },
    { ch: "grundlagen", q: "Welcher Bus überträgt die Information, <em>wohin</em> gelesen oder geschrieben wird?", o: ["Datenbus", "Steuerbus", "Adressbus", "Systembus"], a: 2, e: "Der Adressbus trägt die Speicheradresse, der Datenbus den Inhalt, der Steuerbus Signale wie Lesen/Schreiben." },
    { ch: "grundlagen", q: "Welcher Kernel-Typ ordnet Linux richtig ein?", o: ["Mikrokernel", "Monolithischer Kernel", "Hybridkernel", "Exokernel"], a: 1, e: "Linux ist monolithisch, aber mit ladbaren Modulen." },
    { ch: "grundlagen", q: "Welche Systeme sind Beispiele für Mikrokernel?", o: ["Linux und UNIX", "Windows 11 und macOS", "MINIX und MACH", "MS-DOS und CP/M"], a: 2, e: "MINIX und MACH sind klassische Mikrokernel. Windows und macOS sind hybrid." },
    { ch: "grundlagen", q: "Was ist ein Nachteil des Mikrokernels gegenüber dem monolithischen Kernel?", o: ["Ein Treiberfehler reißt das ganze System", "Geringere Leistung durch viele IPC-Nachrichten", "Er ist nicht modular", "Er kann keine Threads"], a: 1, e: "Weil Dienste als getrennte Server laufen, kostet die Kommunikation per Nachrichten Zeit. Der erste Punkt ist ein Nachteil des monolithischen Kernels." },
    { ch: "grundlagen", q: "Wie fordert ein Anwendungsprogramm einen Dienst des Kernels an?", o: ["Über einen Systemaufruf (Syscall)", "Durch direkten Hardwarezugriff", "Über die Seitentabelle", "Über den TLB"], a: 0, e: "Anwendungen laufen im User-Modus und dürfen nicht direkt auf Hardware zugreifen." },
    { ch: "speicher", q: "Was ist der Unterschied zwischen Paging und Swapping?", o: ["Paging lagert ganze Prozesse aus, Swapping einzelne Seiten", "Paging lagert einzelne Seiten aus, Swapping ganze Prozesse", "Paging nutzt den TLB, Swapping nicht", "Es gibt keinen Unterschied"], a: 1, e: "Paging ist feingranular (Seiten), Swapping grob (ganzer Prozess)." },
    { ch: "speicher", q: "Wozu dient der TLB?", o: ["Cache für Daten aus dem RAM", "Cache für Adressübersetzungen virtuell → physisch", "Warteschlange für bereite Prozesse", "Puffer für Netzwerkpakete"], a: 1, e: "Der TLB sitzt in der MMU und speichert die zuletzt genutzten Seiten-zu-Rahmen-Zuordnungen." },
    { ch: "speicher", q: "Was passiert bei einem TLB-Fehlschlag (Miss) zuerst?", o: ["Sofort ein Seitenfehler", "Die Seitentabelle im Speicher wird gelesen", "Der Prozess wird ausgelagert", "Die CPU startet neu"], a: 1, e: "Erst die Seitentabelle lesen, dann den Eintrag in den TLB übernehmen. Ein Seitenfehler kommt nur, wenn die Seite gar nicht im RAM liegt." },
    { ch: "speicher", q: "Was bleibt bei der Übersetzung einer virtuellen in eine physische Adresse unverändert?", o: ["Die Seitennummer", "Der Offset", "Die Rahmennummer", "Die ganze Adresse"], a: 1, e: "Die Seitennummer wird durch die Rahmennummer ersetzt, der Offset innerhalb der Seite bleibt." },
    { ch: "speicher", q: "Was löst einen Seitenfehler (Page Fault) aus?", o: ["Ein TLB-Treffer", "Ein Zugriff auf eine Seite, die nicht im RAM liegt", "Ein voller Datenbus", "Ein Prozess im Zustand bereit"], a: 1, e: "Dann lädt das BS die Seite nach (Pagein) und wiederholt den Befehl." },
    { ch: "speicher", q: "Welche Hardware übersetzt virtuelle in physische Adressen?", o: ["ALU", "MMU", "HAL", "DMA-Controller"], a: 1, e: "Memory Management Unit. Die HAL ist eine Software-Schicht von Windows." },
    { ch: "speicher", q: "Wie nennt man den Zustand, in dem das System fast nur noch ein- und auslagert?", o: ["Deadlock", "Thrashing", "Starvation", "Paging"], a: 1, e: "Thrashing: zu wenig RAM für die laufenden Prozesse." },
    { ch: "prozesse", q: "Welche drei Zustände durchläuft ein Prozess während der Laufzeit?", o: ["Neu, aktiv, beendet", "Bereit, aktiv, wartend", "Bereit, blockiert, beendet", "Aktiv, ausgelagert, neu"], a: 1, e: "Neu und beendet sind Anfang und Ende, nicht „während der Laufzeit“. (Probeklausur)" },
    { ch: "prozesse", q: "Ein Prozess wartet auf das Ende einer Festplattenoperation. In welchem Zustand ist er?", o: ["Bereit", "Aktiv", "Wartend (blockiert)", "Neu"], a: 2, e: "Er kann selbst mit CPU nicht weiterrechnen, also wartend." },
    { ch: "prozesse", q: "Die I/O-Operation eines wartenden Prozesses ist fertig. Wohin wechselt er?", o: ["Direkt nach aktiv", "Nach bereit", "Nach beendet", "Er bleibt wartend"], a: 1, e: "Erst nach bereit; die CPU teilt der Scheduler zu." },
    { ch: "prozesse", q: "Was teilen sich Threads desselben Prozesses?", o: ["Stack und Register", "Den Adressraum", "Den Befehlszähler", "Nichts"], a: 1, e: "Jeder Thread hat eigene Register, eigenen Stack und Befehlszähler, aber denselben Adressraum." },
    { ch: "prozesse", q: "Was bedeutet präemptives Scheduling?", o: ["Prozesse geben die CPU freiwillig ab", "Das BS kann einem Prozess die CPU entziehen", "Nur ein Prozess läuft insgesamt", "Prozesse werden nach Größe sortiert"], a: 1, e: "Präemptiv = verdrängend, z. B. bei Ablauf der Zeitscheibe." },
    { ch: "unix", q: "Was speichert eine Inode <strong>nicht</strong>?", o: ["Zugriffsrechte", "Dateigröße", "Den Dateinamen", "Verweise auf Datenblöcke"], a: 2, e: "Der Name steht im Verzeichniseintrag, der auf die Inode zeigt." },
    { ch: "unix", q: "Ein Dateisystem meldet „voll“, obwohl Speicherplatz frei ist. Was ist die wahrscheinliche Ursache?", o: ["Der TLB ist voll", "Alle Inodes sind vergeben", "Der Swap ist voll", "/tmp fehlt"], a: 1, e: "Die Inode-Anzahl ist beim Anlegen fest; viele kleine Dateien verbrauchen sie." },
    { ch: "unix", q: "Welcher Dateideskriptor gehört zu stderr?", o: ["0", "1", "2", "3"], a: 2, e: "0 stdin, 1 stdout, 2 stderr." },
    { ch: "unix", q: "Was macht <code>ps | grep ssh</code>?", o: ["Schreibt die Prozessliste in die Datei grep", "Leitet die Prozessliste an grep, das nach „ssh“ filtert", "Beendet alle ssh-Prozesse", "Startet ssh im Hintergrund"], a: 1, e: "Die Pipe | macht die Ausgabe von ps zur Eingabe von grep." },
    { ch: "unix", q: "In welchem Verzeichnis liegen Konfigurationsdateien?", o: ["/var", "/etc", "/boot", "/lib"], a: 1, e: "/var: Logs und veränderliche Daten, /boot: Kernel, /lib: Bibliotheken." },
    { ch: "unix", q: "Wer entwickelte Linux und wann?", o: ["Tanenbaum, 1987", "Torvalds, 1990/91", "Thompson, 1969", "Rashid, 1985"], a: 1, e: "Tanenbaum: MINIX 1987. Rashid: MACH 1985." },
    { ch: "unix", q: "Was bedeutet „Alles ist eine Datei“?", o: ["Es gibt keine Verzeichnisse", "Auch Geräte und Prozessinfos werden als Dateien angesprochen", "Programme dürfen nur Dateien lesen", "Jede Datei ist ausführbar"], a: 1, e: "z. B. /dev/sda für eine Platte, /proc für Prozesse." },
    { ch: "unix", q: "Welches Linux-Dateisystem bietet Snapshots und Copy-on-Write?", o: ["ext2", "FAT32", "Btrfs", "UFS"], a: 2, e: "Btrfs. ext2 hat nicht einmal Journaling." },
    { ch: "macwin", q: "Welche Aufgabe übernimmt im XNU-Kernel der Mach-Teil?", o: ["Dateisystem und Netzwerk", "Virtueller Speicher, Threads und IPC", "Treiber in C++", "POSIX-Systemaufrufe"], a: 1, e: "Dateisystem, Netz und POSIX kommen aus dem BSD-Teil, Treiber aus dem I/O Kit." },
    { ch: "macwin", q: "Welche Aussage über den MACH-Kernel ist richtig?", o: ["Er ist ein monolithischer Kernel", "Er kennt selbst keine Dateien und keine UNIX-Prozesse", "Er wurde von Linus Torvalds entwickelt", "Er läuft nur auf Windows"], a: 1, e: "MACH ist ein Mikrokernel; Dateien und Prozessmodell liefert die BSD-Schicht." },
    { ch: "macwin", q: "Wie kommuniziert man im MACH-Kernel zwischen Tasks?", o: ["Über Nachrichten an Ports", "Über die Registry", "Nur über Dateien", "Über Interrupts"], a: 0, e: "Mach-IPC basiert auf Messages und Ports." },
    { ch: "macwin", q: "Was macht iOS bei Speichermangel statt zu swappen?", o: ["Es lagert Apps auf die Cloud aus", "Jetsam beendet Apps", "Es vergrößert den TLB", "Es nutzt pagefile.sys"], a: 1, e: "iOS hat keinen klassischen Swap; Jetsam beendet Prozesse." },
    { ch: "macwin", q: "Welche Aussage über den Windows-11-Kernel ist <strong>falsch</strong>?", o: ["Er ist hybrid", "Er nutzt präemptives Scheduling mit 32 Prioritätsstufen", "Es gibt ihn als 32- und 64-Bit-Version", "Er bietet hardwaregestützten Stapelschutz"], a: 2, e: "Windows 11 gibt es nur noch in 64 Bit." },
    { ch: "macwin", q: "Wogegen schützt der hardwaregestützte Stapelschutz von Windows 11?", o: ["Phishing", "Return-Oriented Programming (ROP)", "DDoS-Angriffe", "Thrashing"], a: 1, e: "ROP-Angriffe verbiegen Rücksprungadressen auf dem Stack." },
    { ch: "macwin", q: "Auf welchem System basieren die Ideen von Windows NT?", o: ["UNIX", "VMS", "CP/M", "MINIX"], a: 1, e: "Dave Cutler kam von DEC und brachte VMS-Konzepte mit. MS-DOS war CP/M-ähnlich." },
    { ch: "macwin", q: "Welches Dateisystem erlaubt keine Dateien über 4 GB?", o: ["NTFS", "exFAT", "FAT32", "ReFS"], a: 2, e: "FAT32 begrenzt einzelne Dateien auf 4 GB." },
    { ch: "macwin", q: "Welche Schicht von Windows versteckt Hardware-Unterschiede?", o: ["Executive", "HAL", "Win32-Subsystem", "I/O Kit"], a: 1, e: "Hardware Abstraction Layer. I/O Kit gehört zu macOS." },
    { ch: "mobil", q: "Welche Schicht liegt bei Android ganz unten?", o: ["Application Framework", "Android Runtime", "Linux-Kernel", "Apps"], a: 2, e: "Kernel → Bibliotheken/ART → Framework → Apps." },
    { ch: "mobil", q: "Wie isoliert Android Apps voneinander?", o: ["Gar nicht", "Jede App läuft in einer Sandbox mit eigenem Linux-Benutzer", "Über den TLB", "Über NAT"], a: 1, e: "Sandboxing ist eine Kerneigenschaft von Android." },
    { ch: "netze", q: "Ein Funkgerät erlaubt Senden und Empfangen, aber nicht gleichzeitig. Welcher Modus?", o: ["Simplex", "Halbduplex", "Vollduplex", "Multiplex"], a: 1, e: "Abwechselnd = halbduplex." },
    { ch: "netze", q: "Welcher Modus überträgt nur in eine Richtung?", o: ["Simplex", "Halbduplex", "Vollduplex", "Multiplex"], a: 0, e: "z. B. Radio oder Fernsehen." },
    { ch: "netze", q: "Mehrere Lichtfarben teilen sich eine Glasfaser. Welches Verfahren?", o: ["Raummultiplex", "Zeitmultiplex", "Wellenlängenmultiplex", "Halbduplex"], a: 2, e: "Wellenlängenmultiplex (WDM)." },
    { ch: "netze", q: "In welcher Einheit misst man die Datenrate?", o: ["Hertz", "bit/s", "Dezibel", "Baud pro Hertz"], a: 1, e: "Die Bandbreite misst man in Hertz." },
    { ch: "netze", q: "Welche Kodierung fügt gezielt Redundanz hinzu, um Fehler zu erkennen?", o: ["Quellenkodierung", "Kanalkodierung", "Leitungskodierung", "Komprimierung"], a: 1, e: "Quellenkodierung entfernt Redundanz, Kanalkodierung fügt sie hinzu." },
    { ch: "netze", q: "Bei welcher Topologie darf immer nur eine Station gleichzeitig senden und jede Nachricht erreicht alle?", o: ["Stern", "Bus", "Vollvermascht", "Baum"], a: 1, e: "Gemeinsamer Kanal → Broadcast + Zugriffsverfahren." },
    { ch: "netze", q: "Bei welcher Topologie werden Daten von Station zu Station weitergereicht?", o: ["Bus", "Ring", "Stern", "Vollvermascht"], a: 1, e: "Im Ring leitet jede Station an ihren Nachbarn weiter." },
    { ch: "netze", q: "Wie viele Leitungen braucht ein vollvermaschtes Netz mit 6 Knoten?", o: ["6", "12", "15", "30"], a: 2, e: "n·(n−1)/2 = 6·5/2 = 15." },
    { ch: "netze", q: "Was ist der größte Nachteil der Stern-Topologie?", o: ["Kollisionen", "Der zentrale Knoten ist Single Point of Failure", "Daten laufen im Kreis", "Hohe Kabelzahl wie bei Vollvermaschung"], a: 1, e: "Fällt der Switch aus, ist das Netz weg." },
    { ch: "osi", q: "Auf welcher OSI-Schicht arbeitet ein Router?", o: ["1", "2", "3", "4"], a: 2, e: "Vermittlungsschicht (IP-Adressen, Routing)." },
    { ch: "osi", q: "Auf welcher OSI-Schicht arbeitet ein Switch?", o: ["1", "2", "3", "4"], a: 1, e: "Sicherungsschicht (MAC-Adressen). Hub = Schicht 1." },
    { ch: "osi", q: "Zu welcher OSI-Schicht gehören Ports?", o: ["Vermittlung", "Transport", "Sitzung", "Anwendung"], a: 1, e: "TCP und UDP auf Schicht 4 adressieren Prozesse über Ports." },
    { ch: "osi", q: "Welche OSI-Schicht ist für Kodierung und Verschlüsselung (z. B. JPEG, TLS) zuständig?", o: ["Darstellung", "Sitzung", "Transport", "Sicherung"], a: 0, e: "Schicht 6, Darstellung." },
    { ch: "osi", q: "Welche Aussage ist richtig?", o: ["IP ist verbindungsorientiert", "TCP ist verbindungslos", "TCP ist verbindungsorientiert und zuverlässig", "UDP bestätigt jedes Paket"], a: 2, e: "IP und UDP sind verbindungslos." },
    { ch: "osi", q: "Wie lautet der TCP-Verbindungsaufbau?", o: ["SYN, ACK, FIN", "SYN, SYN-ACK, ACK", "ACK, SYN, ACK", "HELLO, OK, START"], a: 1, e: "Drei-Wege-Handschlag." },
    { ch: "osi", q: "Was kam bei der ersten ARPANET-Übertragung 1969 an?", o: ["„LOGIN“", "„LO“", "„HELLO“", "Nichts"], a: 1, e: "Nach „LO“ stürzte das System ab." },
    { ch: "osi", q: "Wie viele Bit hat eine IPv4-Adresse?", o: ["16", "32", "64", "128"], a: 1, e: "IPv6 hat 128 Bit." },
    { ch: "osi", q: "Wofür steht 127.0.0.1?", o: ["Standard-Gateway", "Loopback, der eigene Rechner", "Broadcast", "DNS-Server"], a: 1, e: "127.0.0.0/8 ist der Loopback-Bereich." },
    { ch: "osi", q: "Welches Protokoll ermittelt bei IPv4 die MAC-Adresse zu einer IP-Adresse?", o: ["DNS", "DHCP", "ARP", "ICMP"], a: 2, e: "Bei IPv6 übernimmt NDP diese Aufgabe." },
    { ch: "osi", q: "Was ist ein FQDN?", o: ["Eine private IP-Adresse", "Ein vollständig qualifizierter Domainname", "Ein DHCP-Pool", "Ein TCP-Port"], a: 1, e: "z. B. www.iu.de." },
    { ch: "osi", q: "Welche Aussage über IPv6 ist richtig?", o: ["Voll kompatibel zu IPv4", "Ermöglicht wieder Ende-zu-Ende-Adressierung ohne NAT", "Hat 32 Bit", "Braucht zwingend NAT"], a: 1, e: "IPv6 ist nicht kompatibel zu IPv4; Übergang z. B. über Dual Stack oder 6to4." },
    { ch: "verteilt", q: "Welche sind die vier Hauptmerkmale verteilter Systeme laut Vorlesung?", o: ["Skalierbarkeit, Nebenläufigkeit, Fehlertoleranz, Transparenz", "Monolithisch, hybrid, mikro, exo", "Simplex, Halbduplex, Vollduplex, Multiplex", "Atomarität, Konsistenz, Isolation, Dauerhaftigkeit"], a: 0, e: "Die anderen Listen sind Kernel-Typen, Übertragungsmodi und ACID. (Probeklausur)" },
    { ch: "verteilt", q: "Der Nutzer merkt nicht, auf welchem Server seine Daten liegen. Welches Merkmal?", o: ["Skalierbarkeit", "Transparenz", "Nebenläufigkeit", "Fehlertoleranz"], a: 1, e: "Ortstransparenz ist eine Form der Transparenz." },
    { ch: "verteilt", q: "Wie viele Prozesse dürfen gleichzeitig in einen durch einen Mutex geschützten Abschnitt?", o: ["Keiner", "Genau einer", "Beliebig viele", "So viele, wie der Zähler erlaubt"], a: 1, e: "Der Zähler ist das Semaphor." },
    { ch: "verteilt", q: "Prozess A hält X und wartet auf Y, Prozess B hält Y und wartet auf X. Was liegt vor?", o: ["Thrashing", "Deadlock", "Race Condition", "Barriere"], a: 1, e: "Zyklisches Warten = Deadlock." },
    { ch: "verteilt", q: "Ein nicht blockierender Aufruf …", o: ["kehrt erst nach Abschluss zurück", "kehrt sofort zurück und liefert ein Handle", "ist immer synchron", "nutzt immer Polling"], a: 1, e: "Über das Handle fragt man später das Ergebnis ab." },
    { ch: "verteilt", q: "Wofür steht das A in ACID?", o: ["Availability", "Atomarität", "Authentisierung", "Asynchron"], a: 1, e: "Ganz oder gar nicht." },
    { ch: "soa", q: "Welche Eigenschaft passt <strong>nicht</strong> zu Microservices?", o: ["Unabhängig deploybar", "Freie Technologiewahl", "Eine gemeinsame Datenbank und ein Deployment für alle", "Kleine Teams"], a: 2, e: "Das beschreibt einen Monolithen." },
    { ch: "soa", q: "Ein Unternehmen mietet virtuelle Server und installiert alles selbst. Welches Cloud-Modell?", o: ["SaaS", "PaaS", "IaaS", "FaaS"], a: 2, e: "Infrastructure as a Service." },
    { ch: "soa", q: "Was ist die bekannte Schwäche des Zwei-Phasen-Commits?", o: ["Er ist nicht atomar", "Fällt der Koordinator aus, blockieren die Teilnehmer", "Er braucht keine Bestätigung", "Er funktioniert nur bei einer Datenbank"], a: 1, e: "Deshalb nutzt man in Microservices oft Sagas." },
    { ch: "soa", q: "Welches Verzeichnis dient in SOA zum Finden von Diensten?", o: ["DNS", "UDDI", "LDAP", "DHCP"], a: 1, e: "Universal Description, Discovery and Integration." },
    { ch: "soa", q: "Was garantiert eine Saga?", o: ["Strenge Konsistenz", "Eventual Consistency über Kompensationen", "Blockierungsfreiheit durch 2PC", "ACID über alle Dienste"], a: 1, e: "Fehler werden durch Kompensationsschritte ausgeglichen." },
    { ch: "mobilcomp", q: "Welche Funktechnik hat die größte Reichweite bei sehr geringer Datenrate?", o: ["NFC", "Bluetooth", "WLAN", "LoRaWAN"], a: 3, e: "LoRaWAN/NB-IoT: 2–15 km, für Sensoren." },
    { ch: "mobilcomp", q: "Bei welchem Modulationsverfahren wird die Frequenz verändert?", o: ["ASK", "FSK", "PSK", "QAM"], a: 1, e: "Frequency Shift Keying." },
    { ch: "mobilcomp", q: "Ein Mitarbeiter verbindet seinen Laptop von zu Hause mit dem Firmennetz. Welche VPN-Art?", o: ["Site-to-Site", "End-to-Site", "End-to-End", "Peer-to-Peer"], a: 1, e: "Einzelnes Gerät zu einem Netz." },
    { ch: "mobilcomp", q: "Was stellt bei Kerberos der Authentication Server (AS) aus?", o: ["Service-Ticket", "Ticket Granting Ticket (TGT)", "Ein Zertifikat", "Eine IP-Adresse"], a: 1, e: "Mit dem TGT holt man beim TGS die Service-Tickets." },
    { ch: "mobilcomp", q: "Wie behält ein Gerät bei Mobile IP seine Erreichbarkeit im Fremdnetz?", o: ["Durch eine neue Heimatadresse", "Durch eine temporäre Care-of-Adresse und den Home Agent", "Durch NAT", "Durch DNS-Caching"], a: 1, e: "Die Heimatadresse bleibt, der Home Agent leitet weiter." }
  ]
};

/* ---------------------------------------------------------------------
   FACH 2 · IT-Projektmanagement
   Quelle: DSIP0126 (Dr. Ch. Tomaschko), Zusammenfassung, Fallstudien, Testklausur
   --------------------------------------------------------------------- */
const ITPM = {
  id: "itpm",
  title: "IT-Projektmanagement",
  short: "ITPM",
  intro: "Klausur: 16 Aufgaben, 90 Punkte, 90 Minuten. Aufgaben 1–6 Single Choice (je 2 P.), 7–12 Multiple Choice (je 3 P.), 13–16 Transferaufgaben (je 15 P.). Zwei Drittel der Punkte stecken in den Transferaufgaben: SMART-Ziel, Stakeholder, Earned Value, Change Request, Risiken, User Story. Tipp des Dozenten: in Transferaufgaben lieber zu viel Text, und mehr Beispiele liefern als verlangt.",
  chapters: [
    {
      id: "grundlagen",
      title: "Projekt, Projektarten und Vorgehensmodelle",
      html: `
<p class="lede">Ein Projekt ist ein zeitlich begrenztes Vorhaben mit einem definierten Ziel und begrenzten Ressourcen. Die Linie (der laufende Betrieb) ist dauerhaft und wiederkehrend.</p>
<h3>Projekt und Prozess (Linie)</h3>
<table>
<tr><th></th><th>Projekt</th><th>Prozess / Linie</th></tr>
<tr><td>Dauer</td><td>zeitlich begrenzt, klarer Start und Ende</td><td>dauerhaft</td></tr>
<tr><td>Inhalt</td><td>einmalig, neuartig, komplex</td><td>wiederkehrend, Routine</td></tr>
<tr><td>Ziel</td><td>definiertes Ergebnis</td><td>stabile, effiziente Abläufe</td></tr>
<tr><td>Organisation</td><td>eigene, temporäre Projektorganisation</td><td>feste Linienorganisation</td></tr>
</table>
<div class="box box--trap"><p>„Viele Personen beteiligt“ macht noch kein Projekt. Entscheidend sind <strong>Befristung, Ziel, begrenzte Ressourcen, Einmaligkeit</strong>. (Testklausur Aufgabe 1)</p></div>
<h3>Projekt, Programm, Portfolio</h3>
<ul>
<li><strong>Projekt</strong>: ein Vorhaben mit eigenem Ziel.</li>
<li><strong>Programm</strong>: mehrere zusammenhängende Projekte, die gemeinsam ein übergeordnetes Ziel (Nutzen) erreichen.</li>
<li><strong>Portfolio</strong>: alle Projekte und Programme einer Organisation; wird gesteuert, um die richtigen Vorhaben auszuwählen und zu priorisieren (Strategie, Ressourcen, Wert).</li>
</ul>
<h3>Typen von IT-Projekten</h3>
<p>Softwareentwicklung, Einführung von Standardsoftware (z. B. ERP), Infrastruktur, Migration, Integration, Digitalisierung von Prozessen, Sicherheits- und Compliance-Projekte.</p>
<h3>Projektlebenszyklus</h3>
<p>Initiierung → Planung → Durchführung → Steuerung/Überwachung (begleitend) → Abschluss. Danach Übergabe in den Betrieb.</p>
<h3>Vorgehensmodelle</h3>
<table>
<tr><th>Ansatz</th><th>Idee</th><th>Passt, wenn …</th></tr>
<tr><td><strong>Prädiktiv / klassisch</strong> (Wasserfall, V-Modell)</td><td>vorab vollständig planen, Phasen nacheinander, Änderungen über Change-Prozess</td><td>Anforderungen stabil und klar, Regulierung, Festpreis</td></tr>
<tr><td><strong>Agil</strong> (Scrum, Kanban)</td><td>iterativ und inkrementell, Empirie, früher Nutzen, Feedback</td><td>Anforderungen unklar oder volatil, Nutzerfeedback wichtig</td></tr>
<tr><td><strong>Hybrid</strong></td><td>klassischer Rahmen (Governance, Budget, Meilensteine, Gates) + agile Umsetzung</td><td>agile Entwicklung trifft auf feste Budgets, Termine, Freigaben oder formale Governance</td></tr>
</table>
<h3>Rollen</h3>
<ul>
<li><strong>Auftraggeber / Sponsor</strong>: will das Ergebnis, stellt Budget, entscheidet bei Eskalation.</li>
<li><strong>Lenkungsausschuss (Steering Committee)</strong>: oberstes Entscheidungsgremium im Projekt; entscheidet über Budget, Scope, Termine, Changes außerhalb der Toleranzen.</li>
<li><strong>Projektleitung</strong>: plant, steuert, berichtet, verantwortet die Zielerreichung im Rahmen der Toleranzen.</li>
<li><strong>Projektteam</strong>: erarbeitet die Ergebnisse.</li>
<li><strong>Governance</strong>: Regeln, Gremien, Entscheidungswege.</li>
</ul>
<h3>Standards und Zertifizierungen</h3>
<table>
<tr><th>Standard</th><th>Kern</th></tr>
<tr><td>ISO 21502</td><td>internationale Leitlinie für Projektmanagement</td></tr>
<tr><td>PMI (PMBOK), CAPM, PMP</td><td>US-Projektmanagement-Institut; Zertifikate für Einsteiger (CAPM) und Erfahrene (PMP)</td></tr>
<tr><td>PRINCE2</td><td>prozessorientierte PM-Methode (UK); Management by Exception, Business Case; <strong>nicht</strong> auf Software beschränkt</td></tr>
<tr><td>IPMA / GPM</td><td><strong>kompetenzorientiert</strong>, 4 Zertifizierungslevel (D, C, B, A)</td></tr>
<tr><td>Scrum.org / Scrum Alliance</td><td>Scrum-Zertifikate (PSM, PSPO)</td></tr>
<tr><td>SAFe</td><td>Skalierung agiler Arbeit auf viele Teams</td></tr>
<tr><td>ITIL</td><td>IT-Service-Management (Betrieb, Übergabe)</td></tr>
<tr><td>IREB (CPRE)</td><td>Requirements Engineering</td></tr>
<tr><td>ISTQB</td><td>Softwaretest</td></tr>
</table>
`
    },
    {
      id: "ziele",
      title: "Projektstart: Problem, Ziel, Business Case, Stakeholder",
      html: `
<p class="lede">Erst das Problem verstehen, dann das Ziel festlegen, erst danach über die Lösung reden.</p>
<h3>Problem, Ziel, Lösung</h3>
<ul>
<li><strong>Problem</strong>: was heute schlecht läuft (z. B. Bearbeitungszeit 48 h).</li>
<li><strong>Ziel</strong>: der angestrebte Zustand, messbar (≤ 24 h).</li>
<li><strong>Lösung</strong>: der Weg dorthin (z. B. Kundenplattform).</li>
</ul>
<h3>Business Case, Projektauftrag, Scope</h3>
<table>
<tr><th>Dokument</th><th>beantwortet</th><th>Inhalt</th></tr>
<tr><td><strong>Business Case</strong></td><td><strong>Warum?</strong> Lohnt es sich?</td><td>Nutzen, Kosten, Risiken, Alternativen, Wirtschaftlichkeit</td></tr>
<tr><td><strong>Projektauftrag</strong> (Project Charter)</td><td>Was genau, mit welchem Mandat?</td><td>Ziele, Rahmen, Budget, Termine, Rollen, Befugnisse; formale Freigabe</td></tr>
<tr><td><strong>Scope</strong></td><td>Was gehört dazu, was nicht?</td><td>Leistungsumfang, In-Scope / Out-of-Scope, <strong>Nicht-Ziele</strong></td></tr>
</table>
<h3>SMART-Ziele</h3>
<table>
<tr><th>Buchstabe</th><th>Bedeutung</th></tr>
<tr><td><strong>S</strong>pezifisch</td><td>konkreter Gegenstand: was genau?</td></tr>
<tr><td><strong>M</strong>essbar</td><td>Kennzahl mit Zielwert</td></tr>
<tr><td><strong>A</strong>kzeptiert / attraktiv</td><td>von den Beteiligten getragen</td></tr>
<tr><td><strong>R</strong>ealistisch</td><td>mit den Ressourcen erreichbar, relevant</td></tr>
<tr><td><strong>T</strong>erminiert</td><td>festes Datum</td></tr>
</table>
<div class="box box--exam"><p>Musterbeispiel (Testklausur Aufgabe 2): „Bis 30.06.2027 wird die durchschnittliche Bearbeitungszeit digitaler Serviceanfragen von 48 auf höchstens 24 Stunden reduziert.“ Gegenstand + Messgröße mit Ausgangs- und Zielwert + Termin. Bewertung in der Transferaufgabe: Gegenstand 1 P., Messbarkeit 1 P., Termin 1 P., Realisierbarkeit/Relevanz 1 P.</p></div>
<div class="box box--trap"><p>„möglichst schnell“, „deutlich steigen“, „gut akzeptieren“ sind <strong>nicht messbar</strong>. Ein Datum allein reicht nicht.</p></div>
<h3>Output, Outcome, Benefit</h3>
<ul>
<li><strong>Output</strong>: das Liefergegenstand (die App ist live).</li>
<li><strong>Outcome</strong>: die Veränderung im Verhalten oder Prozess (Kunden melden Störungen digital).</li>
<li><strong>Benefit</strong>: der messbare Nutzen (Bearbeitungszeit halbiert, Kosten gesenkt). Daraus entsteht <strong>Value</strong>.</li>
<li><strong>Erfolgskriterium</strong>: woran man messbar erkennt, dass das Projekt erfolgreich war.</li>
</ul>
<h3>Stakeholdermanagement</h3>
<p>Ablauf: <strong>identifizieren → analysieren (Einfluss, Interesse, Haltung) → Strategie und Maßnahmen planen → kommunizieren und einbinden → überwachen</strong>.</p>
<table>
<tr><th></th><th>geringes Interesse</th><th>hohes Interesse</th></tr>
<tr><th>hoher Einfluss</th><td><strong>zufrieden halten</strong> (gezielt informieren, Entscheidungen vorlegen)</td><td><strong>eng einbinden</strong> (aktiv beteiligen, regelmäßig adressatengerecht informieren)</td></tr>
<tr><th>geringer Einfluss</th><td><strong>beobachten</strong></td><td><strong>informieren und beteiligen</strong></td></tr>
</table>
<div class="box box--exam"><p>Hoher Einfluss + hohes Interesse = <strong>eng einbinden und regelmäßig adressatengerecht informieren</strong> (Testklausur Aufgabe 3).</p></div>
<h3>Typische Stakeholder (Fallstudie Meyer Industrial Systems, 450 Mitarbeitende)</h3>
<p>Geschäftsführung, Fachbereiche (HR, Produktion, Service, Vertrieb), IT, Mitarbeitende/Key User, <strong>Betriebsrat</strong>, <strong>Datenschutz</strong>, Controlling, externe Dienstleister/Softwareanbieter.</p>
<div class="box box--trap"><p>Fallstudie Workforce-Management: Go-live am 1. Januar wurde öffentlich angekündigt, <strong>ohne Abstimmung</strong> mit Betriebsrat und Datenschutz. Bei Zeiterfassung ist der Betriebsrat mitbestimmungspflichtig: ein Stakeholder mit hohem Einfluss, der eng eingebunden werden muss.</p></div>
`
    },
    {
      id: "anforderungen",
      title: "Anforderungen (Requirements Engineering)",
      html: `
<p class="lede">Anforderungen beschreiben, was das System leisten soll. Schlechte Anforderungen sind eine Hauptursache gescheiterter IT-Projekte.</p>
<h3>Ebenen</h3>
<p>Geschäftsanforderungen (Ziele der Organisation) → Stakeholder-/Nutzeranforderungen → System- bzw. Lösungsanforderungen.</p>
<h3>Ermittlung (Elicitation)</h3>
<p>Interviews, Workshops, Beobachtung, Fragebögen, Dokumentenanalyse, Prototypen, Kreativtechniken.</p>
<h3>Arten</h3>
<ul>
<li><strong>Funktionale Anforderungen</strong>: <em>was</em> das System tut („Kunde kann eine Störung mit Foto melden“).</li>
<li><strong>Nicht-funktionale Anforderungen</strong> (Qualität): <em>wie gut</em> es das tut: Performance, Sicherheit, Verfügbarkeit, Usability. Beispiel: „95 % aller Suchanfragen werden innerhalb von 2 Sekunden beantwortet.“</li>
<li><strong>Randbedingungen</strong>: Gesetze, Budget, Technologievorgaben.</li>
</ul>
<h3>Qualität guter Anforderungen</h3>
<p>eindeutig, vollständig, <strong>prüfbar</strong>, konsistent, priorisiert, verfolgbar, realisierbar.</p>
<h3>Traceability, Baseline, Impact-Analyse</h3>
<ul>
<li><strong>Traceability</strong>: jede Anforderung ist mit Ziel, Umsetzung und Test verknüpft.</li>
<li><strong>Baseline</strong>: eingefrorener, freigegebener Stand (Anforderungen, Plan, Budget), gegen den Abweichungen gemessen werden.</li>
<li><strong>Impact-Analyse</strong>: welche Folgen hat eine Änderung für Scope, Zeit, Kosten, Qualität, Risiken?</li>
</ul>
<h3>Lastenheft und Pflichtenheft</h3>
<table>
<tr><th></th><th>Lastenheft</th><th>Pflichtenheft</th></tr>
<tr><td>Wer schreibt</td><td><strong>Auftraggeber</strong></td><td><strong>Auftragnehmer</strong></td></tr>
<tr><td>Frage</td><td><strong>WAS</strong> und <strong>WOFÜR</strong> soll geliefert werden?</td><td><strong>WIE</strong> und <strong>WOMIT</strong> wird es umgesetzt?</td></tr>
<tr><td>Sicht</td><td>Kunden-/Anforderungssicht</td><td>Umsetzungs-/Lösungssicht</td></tr>
</table>
`
    },
    {
      id: "planung",
      title: "Planung: PSP, Meilensteine, Termine, Schätzung",
      html: `
<p class="lede">Planung macht ein Projekt steuerbar: Was ist zu tun, wer macht es, wann, mit welchem Aufwand und welchen Kosten?</p>
<h3>Die Planungskette</h3>
<ol>
<li>Ziele und Scope klären</li>
<li><strong>Projektstrukturplan (PSP)</strong> mit Arbeitspaketen</li>
<li>Aufwand schätzen</li>
<li>Abhängigkeiten und Ablauf festlegen</li>
<li><strong>Termin- und Meilensteinplan</strong> (Gantt)</li>
<li>Ressourcen- und Kapazitätsplanung</li>
<li>Kosten- und Budgetplanung → Baseline</li>
</ol>
<h3>Projektstrukturplan (PSP, engl. WBS)</h3>
<ul>
<li>Zerlegt das Projekt hierarchisch in <strong>Teilprojekte, Teilaufgaben und Arbeitspakete</strong>.</li>
<li>Gliederung objektorientiert (nach Ergebnissen), funktionsorientiert (nach Tätigkeiten) oder phasenorientiert.</li>
<li>Schafft Struktur, Vollständigkeit und klare Verantwortlichkeit.</li>
<li>Der PSP enthält <strong>keine zeitliche Abfolge</strong>; die zeigt der Terminplan.</li>
</ul>
<div class="box box--trap"><p>PSP ≠ Terminplan, PSP ≠ Stakeholderanalyse, PSP ≠ Kostenübersicht und PSP ersetzt nicht den Projektauftrag. (Testklausur Aufgaben 4 und 9)</p></div>
<h3>Arbeitspaket und Meilenstein</h3>
<ul>
<li><strong>Arbeitspaket</strong>: kleinste Einheit im PSP, mit verantwortlicher Person, Ergebnis, Aufwand, Dauer, Kosten.</li>
<li><strong>Meilenstein</strong>: markiert ein wesentliches Ereignis oder einen Entscheidungspunkt (z. B. Go/No-Go). Er hat <strong>keine Dauer</strong>.</li>
</ul>
<h3>Gantt-Diagramm</h3>
<p>Balkendiagramm über der Zeitachse: Vorgänge als Balken, Abhängigkeiten als Pfeile, Meilensteine als Rauten. Unterstützt die <strong>zeitliche Planung von Vorgängen</strong>.</p>
<h3>Schätzverfahren</h3>
<table>
<tr><th>Verfahren</th><th>Idee</th></tr>
<tr><td><strong>Top-down</strong></td><td>Gesamtwert schätzen und auf Teile verteilen; schnell, ungenau</td></tr>
<tr><td><strong>Analog</strong></td><td>Vergleich mit ähnlichen früheren Projekten</td></tr>
<tr><td><strong>Bottom-up</strong></td><td>jedes Arbeitspaket einzeln schätzen und summieren; genau, aufwendig</td></tr>
<tr><td><strong>Parametrisch</strong></td><td>Formel aus Kenngrößen (z. B. Kosten pro Schnittstelle × Anzahl)</td></tr>
<tr><td><strong>Drei-Punkt / PERT</strong></td><td>optimistisch (O), wahrscheinlich (M), pessimistisch (P): <strong>E = (O + 4M + P) / 6</strong></td></tr>
</table>
<p><strong>Rechenbeispiel PERT</strong>: O = 4, M = 6, P = 14 Tage → E = (4 + 24 + 14) / 6 = <strong>7 Tage</strong>.</p>
<ul>
<li>Schätzungen als <strong>Bandbreiten</strong> angeben, nicht als Scheingenauigkeit.</li>
<li><strong>Rolling Wave Planning</strong>: nahe Phasen detailliert, ferne grob planen und später verfeinern.</li>
</ul>
<h3>Ressourcen und Budget</h3>
<p>Kapazität der Personen (z. B. Key User zu 40 % freigestellt), Sachmittel, externe Leistungen, <strong>Managementreserve</strong> für Unvorhergesehenes.</p>
`
    },
    {
      id: "controlling",
      title: "Controlling und Earned Value",
      html: `
<p class="lede">Controlling vergleicht Plan und Ist, erkennt Abweichungen früh und leitet Maßnahmen ab.</p>
<h3>Controlling-Regelkreis</h3>
<p>Planen (Baseline) → Ist erfassen → Soll-Ist-Vergleich → Abweichung analysieren → Maßnahmen steuern → berichten → erneut planen.</p>
<ul>
<li><strong>Metrik</strong>: jede Messgröße. <strong>KPI</strong>: eine Metrik, die für ein Ziel entscheidend ist und einen Zielwert hat.</li>
<li><strong>Statusbericht</strong>: Ampel für Termine, Kosten, Scope, Qualität, Risiken; Fortschritt, Abweichungen, Maßnahmen, Entscheidungsbedarf.</li>
<li><strong>Toleranzen</strong> und <strong>Management by Exception</strong>: die Projektleitung handelt selbstständig innerhalb vereinbarter Toleranzen und eskaliert erst bei Überschreitung, <strong>nicht jede kleinste Abweichung</strong>.</li>
</ul>
<h3>Earned Value Management (EVM)</h3>
<table>
<tr><th>Größe</th><th>Name</th><th>Bedeutung</th></tr>
<tr><td><strong>BAC</strong></td><td>Budget at Completion</td><td>genehmigtes Gesamtbudget</td></tr>
<tr><td><strong>PV</strong></td><td>Planned Value</td><td>Wert der Arbeit, die bis zum Stichtag geplant war</td></tr>
<tr><td><strong>EV</strong></td><td>Earned Value</td><td>Wert der Arbeit, die tatsächlich erledigt ist (bewerteter Leistungsfortschritt)</td></tr>
<tr><td><strong>AC</strong></td><td>Actual Cost</td><td>tatsächlich angefallene Kosten</td></tr>
</table>
<table>
<tr><th>Formel</th><th>Lesart</th></tr>
<tr><td><strong>CV = EV − AC</strong></td><td>Kostenabweichung; negativ = teurer als geplant</td></tr>
<tr><td><strong>SV = EV − PV</strong></td><td>Terminabweichung (in €); negativ = hinter dem Plan</td></tr>
<tr><td><strong>CPI = EV / AC</strong></td><td>Kosteneffizienz; &lt; 1 ineffizient, &gt; 1 günstig</td></tr>
<tr><td><strong>SPI = EV / PV</strong></td><td>Termineffizienz; &lt; 1 hinter Plan, &gt; 1 voraus</td></tr>
<tr><td><strong>EAC = BAC / CPI</strong></td><td>Prognose der Gesamtkosten bei gleichbleibender Effizienz</td></tr>
</table>
<p class="caption">Merkregel: Es steht immer <strong>EV vorne</strong>. „V“ (Variance) = Differenz, „I“ (Index) = Quotient. C hinten AC, S hinten PV.</p>
<div class="box box--exam"><p><strong>Testklausur Aufgabe 14</strong>: BAC = 600.000 €, PV = 300.000 €, EV = 270.000 €, AC = 330.000 €.<br>
CV = 270.000 − 330.000 = <strong>−60.000 €</strong> · SV = 270.000 − 300.000 = <strong>−30.000 €</strong><br>
CPI = 270.000 / 330.000 = <strong>0,82</strong> · SPI = 270.000 / 300.000 = <strong>0,90</strong><br>
EAC = 600.000 / 0,818 ≈ <strong>733.333 €</strong> (733.000–734.000 € werden akzeptiert)<br>
Interpretation: das Projekt ist <strong>zu teuer</strong> (CPI &lt; 1) und <strong>hinter dem Plan</strong> (SPI &lt; 1); bei gleicher Effizienz Überschreitung um ca. 133.000 €.<br>
Maßnahmen: Ursachen der Kosten- und Terminabweichung analysieren · Scope und Prioritäten prüfen, Engpässe beseitigen · Ressourcen- und Lieferantenmaßnahmen prüfen · bei Toleranzüberschreitung an den Lenkungsausschuss eskalieren.</p></div>
<p><strong>Folienbeispiel</strong>: PV 500.000, EV 400.000, AC 450.000 → SV −100.000, CV −50.000, SPI 0,80, CPI 0,89. EAC-Beispiel: BAC 1 Mio. / CPI 0,8 = 1,25 Mio.</p>
<div class="box box--trap"><p>CV und SV sind <strong>Abweichungen</strong> (in €), CPI und SPI sind <strong>Verhältniszahlen</strong>. AC ist <strong>nicht</strong> das Budget, das ist BAC. Ein CPI über 1 ist <strong>gut</strong>.</p></div>
`
    },
    {
      id: "risiko",
      title: "Risiken, Issues und Change Requests",
      html: `
<p class="lede">Ein Risiko ist ein unsicheres, zukünftiges Ereignis. Ein Issue ist ein Problem, das bereits eingetreten ist.</p>
<table>
<tr><th>Begriff</th><th>Bedeutung</th><th>Umgang</th></tr>
<tr><td><strong>Risiko</strong></td><td>kann eintreten, muss nicht</td><td>vorbeugend: Risikomanagement</td></tr>
<tr><td><strong>Issue</strong></td><td>ist eingetreten</td><td>lösen: Issue-Management, ggf. eskalieren</td></tr>
<tr><td><strong>Change Request</strong></td><td>gewünschte Änderung an Scope, Zeit, Kosten oder Qualität</td><td>formaler Change-Prozess</td></tr>
</table>
<h3>Risikoprozess</h3>
<ol>
<li><strong>Identifizieren</strong> (Workshops, Checklisten, Erfahrungen, Pre-Mortem)</li>
<li><strong>Bewerten</strong>: Eintrittswahrscheinlichkeit × Auswirkung = Risikowert</li>
<li><strong>Behandeln</strong>: Strategie wählen und Maßnahmen festlegen</li>
<li><strong>Überwachen</strong>: Frühwarnindikatoren, Risikoregister aktuell halten</li>
</ol>
<h3>Die vier Risikostrategien</h3>
<ul>
<li><strong>Vermeiden</strong>: Ursache beseitigen (z. B. Funktion streichen).</li>
<li><strong>Vermindern</strong>: Wahrscheinlichkeit oder Auswirkung senken (Probeläufe, Tests).</li>
<li><strong>Übertragen</strong>: auf Dritte (Versicherung, Festpreisvertrag).</li>
<li><strong>Akzeptieren</strong>: bewusst tragen, ggf. mit Reserve.</li>
</ul>
<p><strong>Restrisiko</strong>: das Risiko, das nach den Maßnahmen bleibt. <strong>Risikoregister</strong>: Beschreibung, Ursache, Auswirkung, Bewertung, Verantwortliche, Maßnahmen, Status.</p>
<div class="box box--exam"><p>Risiko immer in drei Teilen formulieren: <strong>Ursache → Auswirkung → Maßnahme</strong>. Beispiel: „Wegen unzureichender Datenqualität (Ursache) drohen weitere Migrationsfehler und Terminverzug (Auswirkung). Maßnahme: Datenbereinigung, Probemigrationen, Data Owner benennen, Qualitäts-Gates.“</p></div>
<h3>Change-Request-Prüfpfad (5 Schritte)</h3>
<ol>
<li><strong>Anforderung erfassen</strong>: Nutzen, Dringlichkeit, betroffene Prozesse beschreiben.</li>
<li><strong>Auswirkungen analysieren</strong>: Scope, Termine, Kosten, Qualität, Ressourcen, Risiken, Abhängigkeiten.</li>
<li><strong>Alternativen vergleichen</strong>: spätere Phase, separates Folgeprojekt oder Aufnahme in den laufenden Scope.</li>
<li><strong>Entscheidung treffen</strong>: Governance und Toleranzen prüfen; zuständige Instanz bzw. Lenkungsausschuss entscheidet.</li>
<li><strong>Änderung nachführen</strong>: Entscheidung dokumentieren; bei Freigabe Baseline, Planung und Budget anpassen und kommunizieren.</li>
</ol>
<h3>Eskalation</h3>
<p>Wenn eine Abweichung die vereinbarten Toleranzen überschreitet oder die Projektleitung nicht selbst entscheiden darf: an die nächsthöhere Instanz (Auftraggeber, Lenkungsausschuss) mit Lage, Optionen und Empfehlung.</p>
`
    },
    {
      id: "beschaffung",
      title: "Beschaffung, Qualität, Test und Go-live",
      html: `
<h3>Make or Buy</h3>
<p>Selbst entwickeln (Kontrolle, Passgenauigkeit, Know-how) oder kaufen bzw. vergeben (schneller, Standard, Expertise). Kriterien: Kernkompetenz, Kosten über Lebenszyklus, Zeit, Risiko, Abhängigkeit vom Anbieter.</p>
<h3>Vertragsarten</h3>
<table>
<tr><th></th><th>Festpreis</th><th>Time &amp; Material (Aufwand)</th></tr>
<tr><td>Preis</td><td>fix für definierten Umfang</td><td>nach geleisteten Stunden</td></tr>
<tr><td>Risiko</td><td>trägt eher der Lieferant</td><td>trägt eher der Auftraggeber</td></tr>
<tr><td>passt bei</td><td>klarem, stabilem Scope</td><td>unklarem oder sich änderndem Scope (agil)</td></tr>
</table>
<p><strong>Lieferantensteuerung</strong> (Vendor Governance): klare Leistungsbeschreibung, Abnahmekriterien, regelmäßige Reviews, SLAs, Eskalationswege.</p>
<h3>Technische Schulden</h3>
<p>Abkürzungen in Code oder Architektur, die heute Zeit sparen und später Mehraufwand kosten. <strong>Tilgung</strong> (Principal) = Aufwand, die Abkürzung zu beheben; <strong>Zinsen</strong> (Interest) = laufender Mehraufwand, solange sie besteht.</p>
<h3>Security, Privacy, Compliance by Design</h3>
<p>Sicherheit, Datenschutz (DSGVO) und Regeln von Anfang an einplanen, nicht am Ende prüfen.</p>
<h3>Qualität und Test</h3>
<ul>
<li>Teststufen: Komponenten-, Integrations-, System-, Abnahmetest (UAT).</li>
<li><strong>Eingangskriterien</strong> (Entry): wann darf ein Test beginnen? <strong>Ausgangskriterien</strong> (Exit): wann ist er bestanden?</li>
<li><strong>Severity</strong> = wie schwer wirkt der Fehler technisch; <strong>Priority</strong> = wie dringend muss er behoben werden. Beides kann auseinanderfallen (Tippfehler im Logo: geringe Severity, hohe Priority).</li>
<li><strong>Quality Gate</strong>: Prüfpunkt, an dem festgelegte Kriterien erfüllt sein müssen, bevor es weitergeht.</li>
</ul>
<h3>Go-live</h3>
<ul>
<li><strong>Cutover</strong>: der geplante Umstieg vom Alt- auf das Neusystem (Drehbuch, Zeitfenster, Rückfallplan).</li>
<li><strong>Migration</strong>: Daten bereinigen, übertragen, prüfen (Probemigrationen).</li>
<li><strong>Go/No-Go-Entscheidung</strong>: anhand vorher festgelegter Kriterien.</li>
<li><strong>Hypercare</strong>: Phase intensiver Betreuung direkt nach dem Go-live, danach Übergabe in den Regelbetrieb (ITIL).</li>
</ul>
`
    },
    {
      id: "agil",
      title: "Agilität und Scrum",
      html: `
<p class="lede">Agil heißt: in kurzen Zyklen liefern, Feedback holen, anpassen. Scrum ist das bekannteste Framework dafür.</p>
<h3>Empirie: die drei Säulen</h3>
<p><strong>Transparenz</strong> (alle sehen den echten Stand) · <strong>Überprüfung</strong> (Inspection: regelmäßig prüfen) · <strong>Anpassung</strong> (Adaptation: bei Abweichung reagieren).</p>
<p><strong>Iteration</strong>: ein fester Zeitabschnitt (Sprint). <strong>Inkrement</strong>: ein nutzbares, fertiges Stück Produkt am Ende.</p>
<h3>Die drei Verantwortlichkeiten</h3>
<table>
<tr><th>Rolle</th><th>Verantwortung</th></tr>
<tr><td><strong>Product Owner</strong></td><td><strong>maximiert den Wert des Produkts</strong>, verantwortet und priorisiert das Product Backlog, Product Goal; eine Person, kein Komitee</td></tr>
<tr><td><strong>Scrum Master</strong></td><td>verantwortet die <strong>Wirksamkeit von Scrum</strong>: coacht, beseitigt Hindernisse, moderiert bei Bedarf; kein Projektleiter</td></tr>
<tr><td><strong>Developers</strong></td><td>erstellen das Inkrement, planen den Sprint Backlog, organisieren sich selbst, verantworten Qualität (DoD)</td></tr>
</table>
<div class="box box--trap"><p>Der PO <strong>weist keine technischen Aufgaben</strong> zu, das organisiert das Team selbst. Freigaben des Lenkungsausschusses sind keine Scrum-Rolle. (Testklausur Aufgabe 5)</p></div>
<h3>Die fünf Events</h3>
<table>
<tr><th>Event</th><th>Zweck</th></tr>
<tr><td><strong>Sprint</strong></td><td>Container für alles, max. ein Monat, fester Rhythmus</td></tr>
<tr><td><strong>Sprint Planning</strong></td><td>Warum (Sprint Goal), Was (Auswahl aus dem Backlog), Wie (Plan)</td></tr>
<tr><td><strong>Daily Scrum</strong></td><td>15 Minuten der <strong>Developers</strong>: Fortschritt zum Sprint Goal prüfen, Plan anpassen; <strong>kein Statusmeeting fürs Management</strong></td></tr>
<tr><td><strong>Sprint Review</strong></td><td><strong>Produkt</strong>: Inkrement mit Stakeholdern ansehen, Feedback, Backlog anpassen</td></tr>
<tr><td><strong>Sprint Retrospektive</strong></td><td><strong>Zusammenarbeit</strong>: wie arbeiten wir, was verbessern wir?</td></tr>
</table>
<div class="box box--trap"><p>Review und Retro haben <strong>nicht</strong> denselben Zweck: Review = Produkt und Feedback, Retro = Prozess und Team. (Testklausur Aufgabe 10)</p></div>
<h3>Artefakte und Commitments</h3>
<table>
<tr><th>Artefakt</th><th>Commitment</th></tr>
<tr><td>Product Backlog</td><td><strong>Product Goal</strong></td></tr>
<tr><td>Sprint Backlog</td><td><strong>Sprint Goal</strong></td></tr>
<tr><td>Increment</td><td><strong>Definition of Done</strong> (ein Inkrement muss nutzbar sein und der DoD entsprechen)</td></tr>
</table>
<h3>Produktvision bis Akzeptanzkriterium</h3>
<ul>
<li><strong>Vision</strong>: wohin soll das Produkt, für wen, welcher Nutzen.</li>
<li><strong>Persona</strong>: typischer, konkret beschriebener Nutzer.</li>
<li><strong>Epic</strong>: große Anforderung, die in Stories zerlegt wird.</li>
<li><strong>User Story</strong>: „Als &lt;Rolle&gt; möchte ich &lt;Ziel/Funktion&gt;, damit &lt;Nutzen&gt;.“ Gute Stories folgen INVEST (independent, negotiable, valuable, estimable, small, testable).</li>
<li><strong>Akzeptanzkriterien</strong>: prüfbare Bedingungen, wann die Story erfüllt ist (oft Gegeben/Wenn/Dann).</li>
</ul>
<div class="box box--exam"><p><strong>Testklausur Aufgabe 16</strong>: „Als Kunde möchte ich eine Störung mit Foto melden, damit der Service das Problem schneller beurteilen und gezielter reagieren kann.“ (Rolle, Funktion, Nutzen = 3 P.)<br>
Akzeptanzkriterien: (1) Ein Foto kann aufgenommen oder hochgeladen werden. (2) Versand ist erst mit definierten Pflichtangaben möglich (z. B. Seriennummer, Beschreibung). (3) Nach erfolgreichem Versand wird eine Vorgangsnummer oder Bestätigung angezeigt. Für Sicherheit noch eins dazu: (4) Die Meldung erscheint innerhalb von 1 Minute im Service-Backend.<br>
Priorisierung: 1. Störungsmeldung mit Foto, 2. Chat, 3. Ersatzteilshop, weil das Product Goal schnellere Servicebearbeitung ist.<br>
Hybrid ist sinnvoll, wenn agile Entwicklung mit festen Budgetgrenzen, Release-Gates, festen Lieferterminen, regulatorischen Freigaben oder formaler Governance zusammenkommt.</p></div>
<h3>Backlog priorisieren</h3>
<p>Nach Wert, Risiko, Abhängigkeiten, Kosten und Dringlichkeit; Methoden z. B. MoSCoW (Must, Should, Could, Won't), Wert/Aufwand.</p>
`
    },
    {
      id: "kanban",
      title: "Kanban, Flow und skalierte Agilität",
      html: `
<h3>Kanban: die Kernpraktiken</h3>
<ul>
<li><strong>Workflow visualisieren</strong> (Board mit Spalten).</li>
<li><strong>WIP-Limits</strong>: begrenzen parallele Arbeit pro Spalte.</li>
<li><strong>Pull-Prinzip</strong>: neue Arbeit wird erst aufgenommen, wenn <strong>nachgelagerte Kapazität frei</strong> ist.</li>
<li>Flow messen und steuern, Regeln explizit machen, <strong>kontinuierlich verbessern</strong>.</li>
<li>Kanban schreibt <strong>keine festen Iterationen</strong> und keine Rollen vor.</li>
</ul>
<h3>Flow-Kennzahlen</h3>
<table>
<tr><th>Kennzahl</th><th>Bedeutung</th></tr>
<tr><td><strong>Lead Time</strong></td><td>vom <strong>Eingang der Anforderung</strong> bis zur Lieferung (Kundensicht)</td></tr>
<tr><td><strong>Cycle Time</strong></td><td>vom <strong>Arbeitsbeginn</strong> bis zur Fertigstellung (Teamsicht); daher Cycle Time ≤ Lead Time</td></tr>
<tr><td><strong>Throughput</strong></td><td>erledigte Einheiten pro Zeit</td></tr>
<tr><td><strong>WIP</strong></td><td>Anzahl begonnener, nicht fertiger Einheiten</td></tr>
</table>
<p><strong>Rechenbeispiele</strong>: 48 Tickets in 4 Wochen → Throughput = 48 / 4 = <strong>12 pro Woche</strong>. Cycle Times 3, 5, 4, 6, 2 Tage → Durchschnitt = 20 / 5 = <strong>4 Tage</strong>.</p>
<p class="caption">Little's Law: durchschnittliche Durchlaufzeit = WIP / Throughput. Mehr WIP heißt längere Durchlaufzeit.</p>
<div class="box box--trap"><p>„Mehr gleichzeitig beginnen verbessert den Flow“ ist <strong>falsch</strong>. Hoher WIP erhöht Durchlaufzeiten und Belastung. (Testklausur Aufgabe 11)</p></div>
<h3>Hybride und skalierte Ansätze</h3>
<ul>
<li><strong>Hybrid</strong>: klassische Governance (Phasen, Gates, Budget, Lenkungsausschuss) + agile Umsetzung (Sprints).</li>
<li><strong>Disciplined Agile (DA)</strong>: Werkzeugkasten, um den <strong>Way of Working kontextabhängig</strong> zu wählen.</li>
<li><strong>SAFe</strong> (Scaled Agile Framework): <strong>Skalierung</strong> agiler Arbeit auf viele Teams (Agile Release Train, PI Planning).</li>
</ul>
<h3>Werkzeuge</h3>
<p>Jira und Azure DevOps (Backlogs, Boards, operative Nachverfolgung) · Confluence (Dokumentation) · MS Project (Gantt, Termine) · Miro (Workshops, Whiteboard).</p>
`
    },
    {
      id: "fuehrung",
      title: "Führung, Veränderung, Krise und Erfolg",
      html: `
<h3>Führen ohne Hierarchie</h3>
<p>Projektleitungen haben oft keine disziplinarische Macht über das Team. Sie wirken über Klarheit (Ziele, Rollen), Vertrauen, Kommunikation, Einbindung, Vorbild und das Lösen von Konflikten.</p>
<h3>Organisatorische Veränderung und Akzeptanz</h3>
<p>Ein IT-System bringt nur Nutzen, wenn es genutzt wird (Adoption): Betroffene früh einbinden, Nutzen erklären, Key User, Schulung, Unterstützung nach dem Go-live, Widerstände ernst nehmen. Übergabe in den Betrieb nach ITIL.</p>
<h3>Krise und Recovery</h3>
<ul>
<li>Lage ehrlich bewerten, Ursachen analysieren, Optionen aufzeigen.</li>
<li>Neu planen (Re-Baseline), Scope reduzieren, Ressourcen anpassen, ggf. abbrechen.</li>
<li><strong>Keine Sunk-Cost-Logik</strong>: Bereits ausgegebenes Geld ist kein Grund weiterzumachen. Entscheidend ist der künftige Nutzen im Vergleich zu den künftigen Kosten.</li>
</ul>
<h3>Projektmanagementerfolg und Projekterfolg</h3>
<ul>
<li><strong>PM-Erfolg</strong>: in Zeit, Budget und Scope geliefert (Output).</li>
<li><strong>Projekterfolg</strong>: der angestrebte Nutzen tritt ein (Outcome, Benefit, Value).</li>
<li>Kette: <strong>Output → Outcome → Benefit → Value</strong>.</li>
</ul>
<h3>Portfolio und PMO</h3>
<ul>
<li><strong>Portfoliomanagement</strong>: die richtigen Projekte auswählen, priorisieren, Ressourcen verteilen, an der Strategie ausrichten.</li>
<li><strong>PMO</strong> (Project Management Office): Standards, Methoden, Vorlagen, Reporting, Unterstützung. <strong>EPMO</strong>: unternehmensweit, nah an der Strategie.</li>
</ul>
<h3>Verhaltensorientiertes Projektmanagement (Denkfehler)</h3>
<table>
<tr><th>Verzerrung</th><th>Bedeutung</th></tr>
<tr><td>Planning Fallacy</td><td>Dauer und Kosten systematisch unterschätzen</td></tr>
<tr><td>Optimism Bias</td><td>zu positive Erwartungen</td></tr>
<tr><td>Anchoring</td><td>an einer ersten Zahl hängen bleiben</td></tr>
<tr><td>Confirmation Bias</td><td>nur Bestätigendes wahrnehmen</td></tr>
<tr><td>Escalation of Commitment</td><td>an scheiternden Vorhaben festhalten, weil schon viel investiert wurde</td></tr>
</table>
<p>Gegenmittel: <strong>Referenzklassen-Prognose</strong> (mit vergleichbaren Projekten schätzen), <strong>Pre-Mortem</strong> (vorab annehmen, das Projekt sei gescheitert, und Gründe sammeln), unabhängige Reviews.</p>
<h3>Daten-Governance</h3>
<p>Rollen: <strong>Data Owner</strong> (fachlich verantwortlich) und <strong>Data Steward</strong> (pflegt Qualität im Alltag). Qualitätsdimensionen: Richtigkeit, Vollständigkeit, Konsistenz, Aktualität, Eindeutigkeit.</p>
<h3>Fallbeispiele aus der Vorlesung</h3>
<p><strong>GOV.UK</strong>: Erfolg durch nutzerzentriertes, iteratives Vorgehen und kleine Schritte. <strong>NHS NPFIT</strong> (britisches Gesundheitswesen): gescheitert als zentral geplantes Großprojekt ohne ausreichende Einbindung der Nutzer, mit Milliardenverlusten.</p>
`
    },
    {
      id: "faelle",
      title: "Fallstudien und Transferaufgaben: Musterlösungen",
      html: `
<p class="lede">Transferaufgaben bringen 60 von 90 Punkten. Schreib ausführlich, begründe, und liefere mehr Beispiele als verlangt.</p>
<h3>Schema für jede Transferaufgabe</h3>
<ol>
<li>Begriff kurz definieren (zeigt Fachwissen).</li>
<li>Auf den Fall anwenden, mit Zahlen und Namen aus dem Text.</li>
<li>Annahmen offen nennen.</li>
<li>Entscheidung oder Empfehlung mit Begründung (Kosten, Nutzen, Risiko).</li>
<li>Ein zusätzliches Beispiel oder Kriterium als Reserve.</li>
</ol>
<h3>Aufgabe 13 · Projektstart Kundenplattform (15 P.)</h3>
<p><strong>a) SMART-Ziel (4 P.)</strong>: „Bis spätestens sechs Monate nach Projektstart wird eine produktiv nutzbare Kundenplattform eingeführt, über die mindestens 80 % der priorisierten Serviceanliegen digital erfasst werden können.“</p>
<p><strong>b) Nicht-Ziele (3 P.)</strong>: keine vollständige Ablösung aller Backoffice-Systeme in Phase 1 · keine Umsetzung sämtlicher Vertriebs- und Marketingfunktionen, Fokus auf priorisierte Services · (Reserve) keine Integration des Ersatzteilshops in Release 1.</p>
<p><strong>c) Stakeholder (8 P.)</strong>:</p>
<table>
<tr><th>Stakeholder</th><th>Einfluss</th><th>Interesse</th><th>Maßnahme</th></tr>
<tr><td>Geschäftsführung</td><td>hoch</td><td>hoch</td><td>regelmäßige Steering-Informationen, Budget- und Scope-Entscheidungen</td></tr>
<tr><td>Service</td><td>mittel–hoch</td><td>hoch</td><td>Workshops, Key User, Reviews, fachliche Abnahme</td></tr>
<tr><td>IT</td><td>hoch</td><td>hoch</td><td>technische Abstimmung, Architektur- und Betriebsentscheidungen</td></tr>
<tr><td>Vertrieb (Reserve)</td><td>mittel–hoch</td><td>hoch</td><td>Anforderungsworkshops, abgestimmte Priorisierung</td></tr>
</table>
<h3>Aufgabe 14 · Earned Value (15 P.)</h3>
<p>Siehe Kapitel Controlling: CV −60.000 €, SV −30.000 €, CPI 0,82, SPI 0,90, EAC ≈ 733.333 €. Immer Formel, Einsetzen, Ergebnis mit Einheit, dann Interpretation in Worten.</p>
<h3>Aufgabe 15 · ERP-Projekt: Change, Risiko, Reporting (15 P.)</h3>
<p class="caption">Lage: Migration 4 Wochen verspätet, Dienstleister bietet Hilfe für 80.000 €, Vertrieb will zusätzlich ein CRM-Modul.</p>
<p><strong>a) Change-Request-Prüfpfad (5 P.)</strong>: erfassen (Nutzen, Dringlichkeit, Prozesse) → Auswirkungen analysieren (Scope, Termine, Kosten, Qualität, Ressourcen, Risiken, Abhängigkeiten) → Alternativen vergleichen (spätere Phase, Folgeprojekt, Aufnahme in Scope) → Entscheidung durch zuständige Instanz/Lenkungsausschuss nach Toleranzen → dokumentieren, bei Freigabe Baseline, Plan und Budget anpassen.</p>
<p><strong>b) Zwei Risiken (5 P.)</strong>:</p>
<table>
<tr><th>Risiko</th><th>Ursache</th><th>Auswirkung</th><th>Maßnahme</th></tr>
<tr><td>Datenqualität/Migration</td><td>unzureichende Stammdatenqualität (18 % fehlerhaft)</td><td>weitere Migrationsfehler, Terminverzug</td><td>Datenbereinigung, Probeläufe, Data Owner, Qualitäts-Gates</td></tr>
<tr><td>Scope Creep</td><td>CRM-Modul bindet Schlüsselressourcen</td><td>Budgetüberschreitung, Verzögerung</td><td>Scope-Freeze bzw. formaler Change-Prozess, getrennte Planung</td></tr>
<tr><td>(Reserve) Key-User-Kapazität</td><td>Key User nur zu 20 % statt 40 % verfügbar</td><td>Tests und Abnahmen verzögern sich, Akzeptanz sinkt</td><td>Freistellung eskalieren, Vertretung, Backfill</td></tr>
</table>
<p><strong>c) Empfehlung an den Lenkungsausschuss (5 P.)</strong>: CRM <strong>nicht automatisch</strong> in den laufenden Scope aufnehmen, sondern separat per Change Request bewerten (Fallstudie: +180.000 €, +6 Wochen; CRM ist ausdrücklich Out of Scope). Externe Unterstützung für 80.000 € nur nach Prüfung von Termin- und Ausfallnutzen freigeben; die Reserve beträgt genau 80.000 €, sie wäre damit aufgebraucht. Alternativ Terminverschiebung prüfen und Zeit-/Risikofolgen gegen Mehrkosten abwägen. Entscheidungsbedarf: Terminsicherung vs. Mehrkosten. Da der Go-live bereits kommuniziert ist, Kommunikation an die Stakeholder mitplanen.</p>
<h3>Aufgabe 16 · Agile Kunden-App (15 P.)</h3>
<p>Siehe Kapitel Scrum: User Story, drei (besser vier) Akzeptanzkriterien, Priorisierung Störungsmeldung → Chat → Shop mit Begründung über das Product Goal, Hybrid-Begründung.</p>
<h3>Fallstudie ERP · Eckdaten</h3>
<table>
<tr><th>Posten</th><th>Betrag</th></tr>
<tr><td>Software</td><td>210.000 €</td></tr>
<tr><td>Implementierungspartner</td><td>370.000 €</td></tr>
<tr><td>Datenmigration</td><td>150.000 €</td></tr>
<tr><td>Schnittstellen</td><td>160.000 €</td></tr>
<tr><td>interne Ressourcen</td><td>110.000 €</td></tr>
<tr><td>Test und Schulung</td><td>120.000 €</td></tr>
<tr><td>Reserve</td><td>80.000 €</td></tr>
<tr><th>Gesamt (12 Monate)</th><th>1.200.000 €</th></tr>
</table>
<p>Out of Scope: CRM, HR, CAD/PLM, MES, Kundenplattform. Ereignisse Phase B: 18 % fehlerhafte Stammdaten, 4 Wochen Verzug, Partner verlangt +80.000 €, CRM-Change +180.000 € und +6 Wochen, Key User zu 20 % statt 40 %, Go-live bereits kommuniziert.</p>
<h3>Fallstudie Agile Kundenplattform · Eckdaten</h3>
<p>MVP in 12 Wochen, 240.000 €, 6 Pilotkunden. Feedback: Störungsmeldung mit Foto gewünscht, Ersatzteilshop wird nicht gebraucht, die Geschäftsführung verlangt einen Chat, die Seriennummer muss Pflichtfeld sein. Lehre: Das Backlog folgt dem Nutzerfeedback und dem Product Goal, nicht der lautesten Stimme; der PO entscheidet über die Reihenfolge und begründet sie.</p>
`
    }
  ],
  cards: [
    { ch: "grundlagen", q: "Definition Projekt?", a: "Zeitlich begrenztes, einmaliges Vorhaben mit definiertem Ziel und begrenzten Ressourcen." },
    { ch: "grundlagen", q: "Projekt vs. Linie?", a: "Projekt: befristet, einmalig, eigenes Ziel, temporäre Organisation. Linie: dauerhaft, wiederkehrend, Routine." },
    { ch: "grundlagen", q: "Projekt, Programm, Portfolio?", a: "Projekt: ein Vorhaben. Programm: zusammenhängende Projekte für ein übergeordnetes Ziel. Portfolio: alle Projekte/Programme, gesteuert nach Strategie." },
    { ch: "grundlagen", q: "Phasen des Projektlebenszyklus?", a: "Initiierung, Planung, Durchführung, Steuerung (begleitend), Abschluss." },
    { ch: "grundlagen", q: "Prädiktiv vs. agil vs. hybrid?", a: "Prädiktiv: vorab planen, Phasen nacheinander. Agil: iterativ, Feedback, Inkremente. Hybrid: klassische Governance + agile Umsetzung." },
    { ch: "grundlagen", q: "Aufgabe des Lenkungsausschusses?", a: "Oberstes Entscheidungsgremium: Budget, Scope, Termine, Changes und Eskalationen außerhalb der Toleranzen." },
    { ch: "grundlagen", q: "Wofür steht IPMA, was ist besonders?", a: "International Project Management Association (in DE: GPM). Kompetenzorientiert, 4 Zertifizierungslevel." },
    { ch: "grundlagen", q: "Ist PRINCE2 ein Softwareentwicklungsframework?", a: "Nein. PRINCE2 ist eine allgemeine, prozessorientierte PM-Methode (Business Case, Management by Exception)." },
    { ch: "grundlagen", q: "Wofür stehen ITIL, IREB, ISTQB?", a: "ITIL: IT-Service-Management. IREB: Requirements Engineering. ISTQB: Softwaretest." },
    { ch: "ziele", q: "Business Case vs. Projektauftrag vs. Scope?", a: "Business Case: warum (Nutzen, Kosten). Projektauftrag: Mandat (Ziele, Budget, Rollen). Scope: was gehört dazu und was nicht." },
    { ch: "ziele", q: "Wofür steht SMART?", a: "Spezifisch, messbar, akzeptiert, realistisch, terminiert." },
    { ch: "ziele", q: "Formuliere ein SMART-Ziel.", a: "„Bis 30.06.2027 wird die durchschnittliche Bearbeitungszeit digitaler Serviceanfragen von 48 auf höchstens 24 Stunden reduziert.“" },
    { ch: "ziele", q: "Was sind Nicht-Ziele und wozu dienen sie?", a: "Ausdrücklich ausgeschlossene Inhalte; sie grenzen den Scope ab und verhindern Scope Creep." },
    { ch: "ziele", q: "Output, Outcome, Benefit?", a: "Output: geliefertes Ergebnis. Outcome: veränderter Prozess/Verhalten. Benefit: messbarer Nutzen." },
    { ch: "ziele", q: "Schritte des Stakeholdermanagements?", a: "Identifizieren, analysieren (Einfluss, Interesse), Strategie planen, einbinden/kommunizieren, überwachen." },
    { ch: "ziele", q: "Die vier Felder der Einfluss-Interesse-Matrix?", a: "Hoch/hoch: eng einbinden. Hoher Einfluss/geringes Interesse: zufrieden halten. Geringer Einfluss/hohes Interesse: informieren. Gering/gering: beobachten." },
    { ch: "anforderungen", q: "Funktionale vs. nicht-funktionale Anforderung?", a: "Funktional: was das System tut. Nicht-funktional: wie gut (z. B. 95 % der Suchen in 2 s)." },
    { ch: "anforderungen", q: "Merkmale guter Anforderungen?", a: "Eindeutig, vollständig, prüfbar, konsistent, priorisiert, verfolgbar, realisierbar." },
    { ch: "anforderungen", q: "Lastenheft vs. Pflichtenheft?", a: "Lastenheft: Auftraggeber, WAS/WOFÜR. Pflichtenheft: Auftragnehmer, WIE/WOMIT." },
    { ch: "anforderungen", q: "Was ist eine Baseline?", a: "Freigegebener, eingefrorener Stand (Anforderungen, Plan, Budget), gegen den Abweichungen gemessen werden." },
    { ch: "anforderungen", q: "Was ist Traceability?", a: "Nachverfolgbarkeit: Anforderung ↔ Ziel ↔ Umsetzung ↔ Test." },
    { ch: "planung", q: "Zweck des Projektstrukturplans (PSP)?", a: "Projekt hierarchisch in Teilaufgaben und Arbeitspakete zerlegen; Struktur und Verantwortlichkeit. Keine Zeitabfolge." },
    { ch: "planung", q: "Was ist ein Meilenstein?", a: "Wesentliches Ereignis oder Entscheidungspunkt ohne Dauer." },
    { ch: "planung", q: "Was enthält ein Arbeitspaket?", a: "Verantwortliche Person, Ergebnis, Aufwand, Dauer, Kosten, Abgrenzung." },
    { ch: "planung", q: "Die 7 Schritte der Planungskette?", a: "Ziele/Scope, PSP, Aufwand schätzen, Abhängigkeiten, Terminplan, Ressourcen, Kosten/Budget → Baseline." },
    { ch: "planung", q: "Vier Schätzverfahren?", a: "Top-down, analog, bottom-up, parametrisch (dazu Drei-Punkt/PERT)." },
    { ch: "planung", q: "PERT-Formel?", a: "E = (O + 4M + P) / 6." },
    { ch: "planung", q: "Was ist Rolling Wave Planning?", a: "Nahe Phasen detailliert, ferne grob planen und laufend verfeinern." },
    { ch: "controlling", q: "Was bedeuten BAC, PV, EV, AC?", a: "BAC Gesamtbudget, PV geplanter Wert, EV erarbeiteter Wert, AC tatsächliche Kosten." },
    { ch: "controlling", q: "Formeln CV und SV?", a: "CV = EV − AC, SV = EV − PV." },
    { ch: "controlling", q: "Formeln CPI und SPI?", a: "CPI = EV / AC, SPI = EV / PV." },
    { ch: "controlling", q: "Formel EAC?", a: "EAC = BAC / CPI." },
    { ch: "controlling", q: "CPI = 1,1. Gut oder schlecht?", a: "Gut: pro ausgegebenem Euro wurden 1,10 € Wert erarbeitet." },
    { ch: "controlling", q: "Earned Value rechnen (Zufallszahlen): CV, SV, CPI, SPI, EAC", a: "Bei jedem Ziehen neue Zahlen.", gen: evGenCard },
    { ch: "controlling", q: "Metrik vs. KPI?", a: "Metrik: jede Messgröße. KPI: zielrelevante Metrik mit Zielwert." },
    { ch: "controlling", q: "Was ist Management by Exception?", a: "Projektleitung handelt innerhalb vereinbarter Toleranzen selbst und eskaliert erst bei Überschreitung." },
    { ch: "controlling", q: "Was steht in einem Statusbericht?", a: "Ampeln (Termine, Kosten, Scope, Qualität, Risiken), Fortschritt, Abweichungen, Maßnahmen, Entscheidungsbedarf." },
    { ch: "risiko", q: "Risiko vs. Issue?", a: "Risiko: unsicheres künftiges Ereignis. Issue: bereits eingetretenes Problem." },
    { ch: "risiko", q: "Die vier Schritte des Risikoprozesses?", a: "Identifizieren, bewerten, behandeln, überwachen." },
    { ch: "risiko", q: "Die vier Risikostrategien?", a: "Vermeiden, vermindern, übertragen, akzeptieren." },
    { ch: "risiko", q: "Was ist das Restrisiko?", a: "Das Risiko, das nach den Maßnahmen verbleibt." },
    { ch: "risiko", q: "Wie bewertet man ein Risiko?", a: "Eintrittswahrscheinlichkeit × Auswirkung." },
    { ch: "risiko", q: "Inhalte eines Risikoregisters?", a: "Beschreibung, Ursache, Auswirkung, Bewertung, Verantwortliche, Maßnahmen, Status, Frühwarnindikatoren." },
    { ch: "risiko", q: "Die 5 Schritte des Change-Request-Prüfpfads?", a: "Erfassen, Auswirkungen analysieren, Alternativen vergleichen, entscheiden (Governance/Lenkungsausschuss), dokumentieren und Baseline nachführen." },
    { ch: "beschaffung", q: "Festpreis vs. Time & Material?", a: "Festpreis: fixer Preis, Risiko beim Lieferanten, klarer Scope. T&M: nach Aufwand, Risiko beim Auftraggeber, flexibler Scope." },
    { ch: "beschaffung", q: "Was sind technische Schulden?", a: "Abkürzungen, die später Mehraufwand kosten: Tilgung (Behebung) und Zinsen (laufender Mehraufwand)." },
    { ch: "beschaffung", q: "Severity vs. Priority?", a: "Severity: technische Schwere. Priority: Dringlichkeit der Behebung." },
    { ch: "beschaffung", q: "Was ist ein Quality Gate?", a: "Prüfpunkt mit festen Kriterien, die vor dem nächsten Schritt erfüllt sein müssen." },
    { ch: "beschaffung", q: "Cutover, Go/No-Go, Hypercare?", a: "Cutover: geplanter Umstieg. Go/No-Go: Entscheidung nach Kriterien. Hypercare: intensive Betreuung nach Go-live." },
    { ch: "agil", q: "Die drei Säulen der Empirie?", a: "Transparenz, Überprüfung, Anpassung." },
    { ch: "agil", q: "Die drei Scrum-Verantwortlichkeiten?", a: "Product Owner, Scrum Master, Developers." },
    { ch: "agil", q: "Hauptverantwortung des Product Owners?", a: "Wert des Produkts maximieren und das Product Backlog verantworten und steuern." },
    { ch: "agil", q: "Aufgabe des Scrum Masters?", a: "Wirksamkeit von Scrum sicherstellen: coachen, Hindernisse beseitigen." },
    { ch: "agil", q: "Die fünf Scrum-Events?", a: "Sprint, Sprint Planning, Daily Scrum, Sprint Review, Sprint Retrospektive." },
    { ch: "agil", q: "Sprint Review vs. Retrospektive?", a: "Review: Produkt/Inkrement und Feedback. Retro: Zusammenarbeit und Prozess verbessern." },
    { ch: "agil", q: "Wem gehört das Daily Scrum?", a: "Den Developers; es ist kein Statusmeeting fürs Management." },
    { ch: "agil", q: "Artefakte und ihre Commitments?", a: "Product Backlog → Product Goal, Sprint Backlog → Sprint Goal, Increment → Definition of Done." },
    { ch: "agil", q: "Satzschablone User Story?", a: "Als <Rolle> möchte ich <Ziel>, damit <Nutzen>." },
    { ch: "agil", q: "Was sind Akzeptanzkriterien?", a: "Prüfbare Bedingungen, wann eine Story erfüllt ist." },
    { ch: "agil", q: "Epic vs. User Story vs. Persona?", a: "Epic: große Anforderung. Story: kleine, lieferbare Einheit. Persona: beschriebener typischer Nutzer." },
    { ch: "kanban", q: "Kernpraktiken von Kanban?", a: "Visualisieren, WIP begrenzen, Pull, Flow steuern, Regeln explizit, kontinuierlich verbessern." },
    { ch: "kanban", q: "Pull-Prinzip?", a: "Neue Arbeit wird erst aufgenommen, wenn nachgelagerte Kapazität frei ist." },
    { ch: "kanban", q: "Lead Time vs. Cycle Time?", a: "Lead Time: ab Eingang der Anforderung. Cycle Time: ab Arbeitsbeginn. Beide bis Fertigstellung." },
    { ch: "kanban", q: "48 Tickets in 4 Wochen: Throughput?", a: "12 Tickets pro Woche." },
    { ch: "kanban", q: "Cycle Times 3, 5, 4, 6, 2: Durchschnitt?", a: "4 Tage." },
    { ch: "kanban", q: "Schreibt Kanban feste Iterationen vor?", a: "Nein." },
    { ch: "kanban", q: "Disciplined Agile vs. SAFe?", a: "DA: Way of Working kontextabhängig wählen. SAFe: agile Arbeit auf viele Teams skalieren." },
    { ch: "kanban", q: "Wann ist hybrid sinnvoll?", a: "Wenn agile Entwicklung auf feste Budgets, Release-Gates, feste Termine, regulatorische Freigaben oder formale Governance trifft." },
    { ch: "fuehrung", q: "Was ist die Sunk-Cost-Falle?", a: "Weitermachen, weil schon viel investiert wurde. Richtig: nur künftigen Nutzen gegen künftige Kosten abwägen." },
    { ch: "fuehrung", q: "PM-Erfolg vs. Projekterfolg?", a: "PM-Erfolg: Zeit, Budget, Scope eingehalten. Projekterfolg: angestrebter Nutzen tritt ein." },
    { ch: "fuehrung", q: "Kette vom Ergebnis zum Wert?", a: "Output → Outcome → Benefit → Value." },
    { ch: "fuehrung", q: "Was ist ein PMO?", a: "Project Management Office: Standards, Methoden, Vorlagen, Reporting, Unterstützung. EPMO: unternehmensweit." },
    { ch: "fuehrung", q: "Nenne vier Denkfehler in Projekten.", a: "Planning Fallacy, Optimism Bias, Anchoring, Confirmation Bias, Escalation of Commitment." },
    { ch: "fuehrung", q: "Was ist ein Pre-Mortem?", a: "Vorab annehmen, das Projekt sei gescheitert, und die Gründe sammeln, um Risiken früh zu erkennen." },
    { ch: "fuehrung", q: "Data Owner vs. Data Steward?", a: "Owner: fachlich verantwortlich. Steward: pflegt die Datenqualität im Alltag." },
    { ch: "fuehrung", q: "Dimensionen der Datenqualität?", a: "Richtigkeit, Vollständigkeit, Konsistenz, Aktualität, Eindeutigkeit." },
    { ch: "faelle", q: "ERP-Fall: Gesamtbudget und Reserve?", a: "1,2 Mio. € in 12 Monaten, Reserve 80.000 €." },
    { ch: "faelle", q: "ERP-Fall: Was empfiehlst du dem Lenkungsausschuss zum CRM?", a: "Nicht automatisch in den Scope; separat per Change Request bewerten (+180k, +6 Wochen, Out of Scope). 80k Hilfe nur nach Nutzenprüfung." },
    { ch: "faelle", q: "Agile Kunden-App: Priorisierung und Grund?", a: "1. Störungsmeldung mit Foto, 2. Chat, 3. Ersatzteilshop, weil das Product Goal schnellere Servicebearbeitung ist." }
  ],
  quiz: [
    { ch: "grundlagen", q: "Welche Aussage beschreibt ein Projekt am treffendsten?", o: ["Eine dauerhaft wiederkehrende Tätigkeit mit unverändertem Ablauf.", "Ein zeitlich begrenztes Vorhaben mit definiertem Ziel und begrenzten Ressourcen.", "Eine Linienfunktion ohne festgelegtes Ende.", "Jede Tätigkeit, an der mehrere Personen beteiligt sind."], a: 1, fixed: true, e: "Befristung, Ziel und begrenzte Ressourcen kennzeichnen ein Projekt. Routine ist Linie, die Personenzahl allein definiert nichts. (Testklausur 1)" },
    { ch: "ziele", q: "Welches Ziel ist nach dem SMART-Prinzip am besten formuliert?", o: ["Die neue App soll möglichst schnell besser werden.", "Bis 30.06. soll die Nutzerzufriedenheit deutlich steigen.", "Bis 30.06.2027 wird die durchschnittliche Bearbeitungszeit digitaler Serviceanfragen von 48 auf höchstens 24 Stunden reduziert.", "Die Fachbereiche sollen die Lösung gut akzeptieren."], a: 2, fixed: true, e: "Nur C hat Gegenstand, messbare Größe mit Ausgangs- und Zielwert und Termin. (Testklausur 2)" },
    { ch: "ziele", q: "Wie sollte ein Stakeholder mit hohem Einfluss und hohem Interesse typischerweise behandelt werden?", o: ["Nur bei Projektabschluss informieren.", "Eng einbinden und regelmäßig adressatengerecht informieren.", "Nur technische Detailberichte senden.", "Nur bei Konflikten kontaktieren."], a: 1, fixed: true, e: "Hoch/hoch = aktiv einbinden, früh in Entscheidungen. (Testklausur 3)" },
    { ch: "planung", q: "Was ist der zentrale Zweck eines Projektstrukturplans (PSP)?", o: ["Die Stakeholder nach Einfluss zu sortieren.", "Das Projekt in Teilaufgaben und Arbeitspakete zu strukturieren.", "Nur die Projektkosten abzubilden.", "Den Statusbericht zu ersetzen."], a: 1, fixed: true, e: "Zeitliche Abläufe zeigt ergänzend der Terminplan. (Testklausur 4)" },
    { ch: "agil", q: "Welche Verantwortung gehört in Scrum primär zum Product Owner?", o: ["Einzelne technische Aufgaben an Developers zuzuweisen.", "Den Wert des Produkts zu maximieren und das Product Backlog verantwortlich zu steuern.", "Jedes Daily Scrum zu moderieren.", "Projektfreigaben des Lenkungsausschusses zu erteilen."], a: 1, fixed: true, e: "Technische Aufgaben organisiert das Team selbst; das Daily gehört den Developers. (Testklausur 5)" },
    { ch: "kanban", q: "Was beschreibt das Pull-Prinzip in Kanban am besten?", o: ["Arbeit wird möglichst früh unabhängig von Kapazitäten begonnen.", "Neue Arbeit wird aufgenommen, wenn nachgelagerte Kapazität verfügbar ist.", "Nur die Projektleitung darf neue Arbeit freigeben.", "Alle offenen Aufgaben werden parallel gestartet."], a: 1, fixed: true, e: "Pull orientiert sich an freier Kapazität und begrenzt WIP. (Testklausur 6)" },
    { ch: "controlling", q: "Welche Aussagen zur Earned-Value-Analyse sind richtig?", o: ["PV steht für Planned Value.", "EV beschreibt den bewerteten Leistungsfortschritt.", "AC bezeichnet das genehmigte Gesamtbudget BAC.", "CPI = EV / AC.", "SPI = EV / PV.", "Ein CPI größer 1 weist grundsätzlich auf Kostenineffizienz hin."], a: [0, 1, 3, 4], fixed: true, e: "AC = Actual Cost, BAC ist das Budget. CPI über 1 ist günstig. (Testklausur 7)" },
    { ch: "risiko", q: "Welche Aussagen zum Risikomanagement sind richtig?", o: ["Ein Risiko ist immer ein bereits eingetretenes Problem.", "Ein Risikoregister kann Bewertung, Verantwortlichkeit und Maßnahmen enthalten.", "Vermeiden, Vermindern, Übertragen und Akzeptieren sind typische Risikostrategien.", "Restrisiko ist das nach Maßnahmen verbleibende Risiko.", "Risiken sollten erst nach Eintritt behandelt werden.", "Frühwarnindikatoren können Veränderungen der Risikolage anzeigen."], a: [1, 2, 3, 5], fixed: true, e: "Ein eingetretenes Problem ist ein Issue. Vorbeugen ist der Kern des Risikomanagements. (Testklausur 8)" },
    { ch: "planung", q: "Welche Aussagen zum klassischen Projektmanagement sind richtig?", o: ["Meilensteine markieren wesentliche Ereignisse oder Entscheidungspunkte.", "Ein Gantt-Diagramm unterstützt die zeitliche Planung von Vorgängen.", "Ein PSP ersetzt den Projektauftrag vollständig.", "Lasten- und Pflichtenheft unterstützen die strukturierte Klärung von Anforderungen und Umsetzung.", "Ein Change Request sollte Auswirkungen auf Projektziele untersuchen.", "Management by Exception verlangt die Eskalation jeder kleinsten Abweichung."], a: [0, 1, 3, 4], fixed: true, e: "PSP und Projektauftrag haben verschiedene Zwecke. Management by Exception eskaliert erst bei Überschreitung der Toleranzen. (Testklausur 9)" },
    { ch: "agil", q: "Welche Aussagen zu Scrum sind richtig?", o: ["Scrum arbeitet mit Sprints.", "Sprint Review und Retrospektive haben denselben Zweck.", "Das Product Backlog ist ein Scrum-Artefakt.", "Der Scrum Master unterstützt die Wirksamkeit von Scrum.", "Das Daily Scrum ist primär ein Statusmeeting für das Management.", "Ein Increment soll nutzbar sein und der Definition of Done entsprechen."], a: [0, 2, 3, 5], fixed: true, e: "Review = Produkt und Feedback, Retro = Zusammenarbeit. Das Daily gehört den Developers. (Testklausur 10)" },
    { ch: "kanban", q: "Welche Aussagen zu Kanban und Flow sind richtig?", o: ["WIP-Limits begrenzen parallele Arbeit.", "Pull koppelt die Aufnahme neuer Arbeit an verfügbare Kapazität.", "Lead Time und Cycle Time sind Flow-Kennzahlen.", "Kanban schreibt zwingend zweiwöchige Iterationen vor.", "Visualisierung des Workflows ist zentral.", "Mehr gleichzeitig begonnene Arbeit verbessert grundsätzlich den Flow."], a: [0, 1, 2, 4], fixed: true, e: "Kanban hat keine festen Iterationen. Hoher WIP verschlechtert den Flow. (Testklausur 11)" },
    { ch: "kanban", q: "Welche Aussagen zu hybriden Ansätzen, Tools und Zertifizierungen sind richtig?", o: ["Ein hybrider Ansatz kann klassische Governance und agile Umsetzung kombinieren.", "Disciplined Agile unterstützt eine kontextabhängige Wahl des Way of Working.", "Jira und Azure DevOps können operative Nachverfolgung unterstützen.", "PRINCE2 ist ausschließlich ein Softwareentwicklungsframework.", "IPMA/GPM nutzt kompetenzorientierte Zertifizierungslevel.", "SAFe adressiert die Skalierung agiler Arbeitsweisen."], a: [0, 1, 2, 4, 5], fixed: true, e: "PRINCE2 ist allgemeines Projektmanagement. (Testklausur 12)" },
    { ch: "controlling", q: "Earned Value: CPI berechnen (Zufallszahlen)", gen: evGenCPI },
    { ch: "controlling", q: "Earned Value: SPI berechnen (Zufallszahlen)", gen: evGenSPI },
    { ch: "controlling", q: "Earned Value: CV berechnen (Zufallszahlen)", gen: evGenCV },
    { ch: "controlling", q: "Earned Value: SV berechnen (Zufallszahlen)", gen: evGenSV },
    { ch: "controlling", q: "Earned Value: EAC berechnen (Zufallszahlen)", gen: evGenEAC },
    { ch: "controlling", q: "Earned Value: SV und CPI (Zufallszahlen)", gen: evGenCombo },
    { ch: "controlling", q: "Earned Value: EAC aus BAC und CPI (Zufallszahlen)", gen: evGenEACSimple },
    { ch: "controlling", q: "Earned Value: Projektlage deuten (Zufallszahlen)", gen: evGenInterp },
    { ch: "controlling", q: "Was ist ein KPI im Unterschied zu einer Metrik?", o: ["Jede beliebige Messgröße", "Eine zielrelevante Metrik mit Zielwert", "Ein Statusbericht", "Eine Toleranzgrenze"], a: 1, e: "Jede KPI ist eine Metrik, aber nicht jede Metrik ist eine KPI." },
    { ch: "planung", q: "O = 4, M = 6, P = 14 Tage. Welche PERT-Schätzung ergibt sich?", o: ["6 Tage", "7 Tage", "8 Tage", "8,7 Tage"], a: 1, e: "(4 + 4·6 + 14) / 6 = 42 / 6 = 7." },
    { ch: "planung", q: "Welche Aussage über Meilensteine ist richtig?", o: ["Sie haben immer eine Dauer von einer Woche", "Sie haben keine Dauer und markieren Ereignisse oder Entscheidungen", "Sie ersetzen Arbeitspakete", "Sie gibt es nur in Scrum"], a: 1, e: "Ein Meilenstein ist ein Zeitpunkt." },
    { ch: "planung", q: "Welches Schätzverfahren summiert die Schätzungen aller Arbeitspakete?", o: ["Top-down", "Analog", "Bottom-up", "Parametrisch"], a: 2, e: "Bottom-up ist genau, aber aufwendig." },
    { ch: "planung", q: "Was beschreibt Rolling Wave Planning?", o: ["Alles zu Beginn detailliert planen", "Nahe Phasen detailliert, ferne grob planen und später verfeinern", "Ohne Plan arbeiten", "Wellenförmige Budgetverteilung"], a: 1, e: "Planung wird schrittweise konkreter." },
    { ch: "anforderungen", q: "Wer erstellt das Pflichtenheft?", o: ["Der Auftraggeber", "Der Auftragnehmer", "Der Lenkungsausschuss", "Der Betriebsrat"], a: 1, e: "Lastenheft: Auftraggeber (was). Pflichtenheft: Auftragnehmer (wie)." },
    { ch: "anforderungen", q: "„95 % aller Suchanfragen werden innerhalb von 2 Sekunden beantwortet.“ Welche Art Anforderung ist das?", o: ["Funktionale Anforderung", "Nicht-funktionale Anforderung (Qualität)", "Randbedingung", "Nicht-Ziel"], a: 1, e: "Sie beschreibt, wie gut (Performance), nicht was." },
    { ch: "anforderungen", q: "Was ist eine Baseline?", o: ["Der erste Entwurf einer Idee", "Ein freigegebener, eingefrorener Stand als Vergleichsbasis", "Das unterste Level im PSP", "Die Mindestqualität"], a: 1, e: "Gegen die Baseline werden Abweichungen gemessen; Änderungen nur per Change." },
    { ch: "ziele", q: "Welches Dokument beantwortet vor allem die Frage „Warum lohnt sich das Projekt?“", o: ["Projektauftrag", "Business Case", "Pflichtenheft", "PSP"], a: 1, e: "Nutzen, Kosten, Risiken, Alternativen." },
    { ch: "ziele", q: "„Kunden melden Störungen jetzt digital statt per Telefon.“ Was ist das?", o: ["Output", "Outcome", "Input", "Baseline"], a: 1, e: "Eine Verhaltens-/Prozessänderung ist ein Outcome. Die gelieferte App wäre der Output." },
    { ch: "ziele", q: "Ein Stakeholder hat hohen Einfluss, aber geringes Interesse. Strategie?", o: ["Eng einbinden", "Zufrieden halten", "Informieren", "Beobachten"], a: 1, e: "Gezielt informieren, nicht überfrachten, Entscheidungen vorlegen." },
    { ch: "ziele", q: "Wozu dienen Nicht-Ziele?", o: ["Sie ersetzen den Business Case", "Sie grenzen den Scope ab", "Sie messen den Erfolg", "Sie sind Risiken"], a: 1, e: "Ausdrücklich ausgeschlossen, was nicht geliefert wird." },
    { ch: "risiko", q: "Die Datenmigration ist bereits vier Wochen im Verzug. Was ist das?", o: ["Ein Risiko", "Ein Issue", "Ein Change Request", "Ein Meilenstein"], a: 1, e: "Bereits eingetreten = Issue." },
    { ch: "risiko", q: "Ein Festpreisvertrag verlagert das Kostenrisiko auf den Lieferanten. Welche Strategie?", o: ["Vermeiden", "Vermindern", "Übertragen", "Akzeptieren"], a: 2, e: "Risikotransfer auf Dritte." },
    { ch: "risiko", q: "Was ist der erste Schritt im Change-Request-Prüfpfad?", o: ["Baseline anpassen", "Anforderung mit Nutzen und Dringlichkeit erfassen", "Lenkungsausschuss entscheidet", "Sofort umsetzen"], a: 1, e: "Erfassen → analysieren → Alternativen → entscheiden → nachführen." },
    { ch: "risiko", q: "Der Vertrieb fordert ein CRM-Modul, das im ERP-Projekt ausdrücklich Out of Scope ist. Was ist richtig?", o: ["Sofort aufnehmen, Kunde ist König", "Über formalen Change Request bewerten und vom Lenkungsausschuss entscheiden lassen", "Ablehnen ohne Prüfung", "Heimlich mit der Reserve finanzieren"], a: 1, e: "Saubere Governance: Change-Prozess, Auswirkungsanalyse, Entscheidung der zuständigen Instanz." },
    { ch: "beschaffung", q: "Bei welchem Vertragstyp trägt der Auftraggeber das höhere Kostenrisiko?", o: ["Festpreis", "Time &amp; Material", "Werkvertrag mit Pauschale", "Keiner"], a: 1, e: "Bei T&amp;M zahlt der Auftraggeber jeden Aufwand." },
    { ch: "beschaffung", q: "Was bezeichnet Hypercare?", o: ["Besonders gründliche Tests vor dem Go-live", "Intensive Betreuungsphase direkt nach dem Go-live", "Ein Risikoregister", "Einen Pflegevertrag"], a: 1, e: "Danach folgt die Übergabe in den Regelbetrieb." },
    { ch: "beschaffung", q: "Ein Fehler hat geringe technische Schwere, muss aber sofort behoben werden. Wie ist er einzustufen?", o: ["Hohe Severity, niedrige Priority", "Niedrige Severity, hohe Priority", "Hohe Severity, hohe Priority", "Kein Fehler"], a: 1, e: "Severity (Schwere) und Priority (Dringlichkeit) sind unabhängig." },
    { ch: "beschaffung", q: "Was sind die „Zinsen“ technischer Schulden?", o: ["Der einmalige Aufwand zur Behebung", "Der laufende Mehraufwand, solange die Schuld besteht", "Kreditkosten", "Lizenzkosten"], a: 1, e: "Der einmalige Aufwand ist die Tilgung." },
    { ch: "agil", q: "Wer verantwortet die Wirksamkeit von Scrum?", o: ["Product Owner", "Scrum Master", "Developers", "Lenkungsausschuss"], a: 1, e: "Der Scrum Master coacht und beseitigt Hindernisse." },
    { ch: "agil", q: "Welches Commitment gehört zum Increment?", o: ["Product Goal", "Sprint Goal", "Definition of Done", "Vision"], a: 2, e: "Product Backlog → Product Goal, Sprint Backlog → Sprint Goal." },
    { ch: "agil", q: "In welchem Event wird die Zusammenarbeit des Teams verbessert?", o: ["Sprint Review", "Sprint Retrospektive", "Sprint Planning", "Daily Scrum"], a: 1, e: "Das Review betrachtet das Produkt." },
    { ch: "agil", q: "Welche User Story ist korrekt formuliert?", o: ["Foto-Upload bauen.", "Als Kunde möchte ich eine Störung mit Foto melden, damit der Service das Problem schneller beurteilen kann.", "Das System muss schnell sein.", "Der Service möchte mehr Fotos."], a: 1, fixed: false, e: "Rolle, Funktion, Nutzen. (Testklausur 16)" },
    { ch: "agil", q: "Welches ist ein prüfbares Akzeptanzkriterium?", o: ["Die Funktion ist benutzerfreundlich.", "Nach dem Versand wird eine Vorgangsnummer angezeigt.", "Das Foto sieht gut aus.", "Kunden mögen die Funktion."], a: 1, e: "Nur dieses Kriterium lässt sich eindeutig mit Ja/Nein testen." },
    { ch: "agil", q: "Was sind die drei Säulen der Empirie in Scrum?", o: ["Planung, Kontrolle, Abschluss", "Transparenz, Überprüfung, Anpassung", "Fokus, Mut, Offenheit", "Vision, Mission, Strategie"], a: 1, e: "Fokus, Mut, Offenheit gehören zu den Scrum-Werten." },
    { ch: "kanban", q: "Ein Team erledigt 48 Tickets in 4 Wochen. Wie hoch ist der Throughput?", o: ["4 pro Woche", "12 pro Woche", "48 pro Woche", "192 pro Woche"], a: 1, e: "48 / 4 = 12." },
    { ch: "kanban", q: "Cycle Times: 3, 5, 4, 6, 2 Tage. Durchschnitt?", o: ["3 Tage", "4 Tage", "5 Tage", "20 Tage"], a: 1, e: "Summe 20 / 5 = 4." },
    { ch: "kanban", q: "Was misst die Lead Time?", o: ["Vom Arbeitsbeginn bis zur Fertigstellung", "Vom Eingang der Anforderung bis zur Lieferung", "Die Länge eines Sprints", "Die Zeit bis zum ersten Meilenstein"], a: 1, e: "Ab Arbeitsbeginn ist die Cycle Time." },
    { ch: "kanban", q: "Welcher Ansatz dient vor allem der Skalierung agiler Arbeit auf viele Teams?", o: ["Kanban", "SAFe", "PRINCE2", "ITIL"], a: 1, e: "Scaled Agile Framework." },
    { ch: "kanban", q: "Wann ist ein hybrider Ansatz besonders sinnvoll?", o: ["Wenn es keine Vorgaben gibt", "Wenn agile Entwicklung auf feste Budgets, Gates oder regulatorische Freigaben trifft", "Nur bei Hardwareprojekten", "Wenn das Team keine Erfahrung hat"], a: 1, e: "Klassische Governance + agile Umsetzung. (Testklausur 16d)" },
    { ch: "fuehrung", q: "Ein Projekt hat schon 2 Mio. € gekostet und wird keinen Nutzen mehr bringen. Was ist richtig?", o: ["Weitermachen, sonst war das Geld verloren", "Nur künftige Kosten und Nutzen zählen; Abbruch prüfen", "Budget verdoppeln", "Nichts entscheiden"], a: 1, e: "Bereits ausgegebenes Geld ist versunken (Sunk Cost)." },
    { ch: "fuehrung", q: "Welcher Denkfehler beschreibt das systematische Unterschätzen von Dauer und Kosten?", o: ["Anchoring", "Planning Fallacy", "Confirmation Bias", "Sunk Cost"], a: 1, e: "Gegenmittel: Referenzklassen-Prognose." },
    { ch: "fuehrung", q: "Das Projekt wurde in Zeit, Budget und Scope geliefert, aber niemand nutzt das System. Was liegt vor?", o: ["Projekterfolg ohne PM-Erfolg", "PM-Erfolg ohne Projekterfolg", "Beides", "Keins von beiden"], a: 1, e: "Der Output ist da, Outcome und Benefit fehlen." },
    { ch: "fuehrung", q: "Wer ist für die Pflege der Datenqualität im Alltag zuständig?", o: ["Data Owner", "Data Steward", "Scrum Master", "Sponsor"], a: 1, e: "Der Data Owner ist fachlich verantwortlich." },
    { ch: "fuehrung", q: "Was ist ein Pre-Mortem?", o: ["Analyse nach dem Scheitern", "Vorab annehmen, das Projekt sei gescheitert, und Gründe sammeln", "Ein Abschlussbericht", "Ein Risikotransfer"], a: 1, e: "Hilft gegen Optimismus." },
    { ch: "faelle", q: "ERP-Fall: Der Dienstleister bietet Hilfe für 80.000 € an. Die Reserve beträgt 80.000 €. Was ist die beste Empfehlung?", o: ["Sofort freigeben", "Nur nach Prüfung von Termin- und Ausfallnutzen freigeben und gegen Terminverschiebung abwägen", "Grundsätzlich ablehnen", "Aus dem Testbudget nehmen"], a: 1, e: "Sonst ist die gesamte Reserve ohne Prüfung verbraucht." },
    { ch: "faelle", q: "Workforce-Management-Fall: Der Go-live wurde ohne Abstimmung mit dem Betriebsrat angekündigt. Welche Einordnung des Betriebsrats ist richtig?", o: ["Beobachten", "Informieren", "Hoher Einfluss, hohes Interesse: eng einbinden", "Nicht relevant"], a: 2, e: "Bei Zeiterfassung hat der Betriebsrat Mitbestimmungsrechte." },
    { ch: "controlling", q: "Earned Value: EV aus Fertigstellungsgrad (Zufallszahlen)", gen: evGenPercent },
  ]
};

/* ---------------------------------------------------------------------
   FACH 3 · IT-Architekturmanagement
   Quelle: IU-Studienskript IAMG01, Folien (M. Aigner), Lernkontrollfragen
   --------------------------------------------------------------------- */
const ITAM = {
  id: "itam",
  title: "IT-Architekturmanagement",
  short: "ITAM",
  intro: "Sechs Lektionen plus Probeklausur (45 Minuten, mit selbst erstellten Lösungen): Grundlagen und Begriffe, Anwendungsportfoliomanagement, Architektur-Governance, Modellierung, Frameworks (TOGAF), Referenzmodelle und Musterkataloge. Die Lernkontrollfragen sind Mehrfachauswahl mit a/b/c: Es können eine, zwei oder alle drei Antworten stimmen. Achte auf Signalwörter wie „immer“, „nur“, „ausschließlich“: sie machen eine Aussage fast immer falsch.",
  chapters: [
    {
      id: "begriffe",
      title: "Grundlagen und Begriffe: Architektur und EAM",
      html: `
<p class="lede">IT-Architekturmanagement (EAM, Enterprise Architecture Management) richtet die gesamte IT-Landschaft eines Unternehmens dauerhaft an seinen Geschäftszielen aus.</p>
<h3>Der Begriff IT-Architektur wird verwendet für …</h3>
<ul>
<li>die <strong>Aktivitäten</strong>, in denen entschieden wird, wie ein System strukturiert und aufgebaut ist,</li>
<li>die <strong>Menge der Ergebnisse</strong>, für die ein IT-Architekt verantwortlich ist (die Struktur selbst und ihre Dokumentation),</li>
<li>das <strong>Berufsfeld</strong> der IT-Architekten,</li>
<li>und allgemein die Struktur eines Systems aus Komponenten, ihren Beziehungen und Prinzipien.</li>
</ul>
<div class="box box--exam"><p>Lernkontrollfrage 1.1: alle drei Verwendungen (Aktivitäten, Ergebnisse, Berufsfeld) sind richtig.</p></div>
<h3>Architekturebenen</h3>
<table>
<tr><th>Ebene</th><th>Fokus</th><th>Wer</th></tr>
<tr><td><strong>Facharchitektur</strong> (Geschäftsarchitektur)</td><td>Geschäftsprozesse, fachliche Funktionen, Geschäftsobjekte; unabhängig von Technik</td><td>Fachbereiche, Business-Architekten</td></tr>
<tr><td><strong>Softwarearchitektur</strong></td><td>Aufbau <strong>eines</strong> Systems: Komponenten, Schnittstellen, Technologien</td><td>Software-/Projektarchitekt</td></tr>
<tr><td><strong>IT-Unternehmensarchitektur</strong> (EA)</td><td><strong>Gesamtheit</strong> aller Anwendungen, Daten, Infrastruktur und ihr Zusammenspiel im Unternehmen</td><td>IT-Unternehmensarchitekt</td></tr>
</table>
<h3>EAM als Managementfunktion</h3>
<p>EAM ist eine <strong>Managementfunktion</strong>. Sie zielt darauf ab, die IT-Infrastruktur möglichst passgenau am Geschäftsmodell auszurichten. Ihre Aufgaben: die Unternehmensarchitektur <strong>gestalten, dokumentieren, analysieren, planen und durchsetzen</strong>.</p>
<h3>Geschäftsstrategie, IT-Strategie, EAM</h3>
<ul>
<li>Die <strong>IT-Strategie wird aus der Geschäftsstrategie abgeleitet</strong>.</li>
<li>Die IT-Strategie <strong>gibt den Rahmen</strong> für EAM vor, nicht umgekehrt.</li>
<li>EAM überführt den <strong>IST-Zustand</strong> der IT-Landschaft schrittweise in den <strong>SOLL-Zustand</strong>.</li>
<li>Der IT-Unternehmensarchitekt berichtet idealerweise <strong>direkt an den CIO</strong>.</li>
</ul>
<div class="box box--trap"><p>„EAM liefert die Vorgaben für die IT-Strategie“ ist <strong>falsch</strong>. Die Richtung ist: Geschäftsstrategie → IT-Strategie → EAM. (Lernkontrollfrage 1.2)</p></div>
<h3>Ziele des EAM</h3>
<table>
<tr><th>Ziel</th><th>Inhalt</th></tr>
<tr><td><strong>Business-IT-Alignment</strong></td><td>effiziente Geschäftsprozesse, passende Organisation, passende Software</td></tr>
<tr><td><strong>Kostenmanagement</strong></td><td>IT-Kosten transparent machen und senken (Redundanzen abbauen)</td></tr>
<tr><td><strong>Sourcing</strong></td><td>entscheiden, in welchem Maß externe Dienstleister einbezogen werden und welche Systeme selbst erstellt oder beschafft werden; auch, wer Infrastrukturdienste erbringt</td></tr>
<tr><td><strong>Time-to-Market</strong></td><td>neue Produkte schneller durch eine flexible IT-Landschaft</td></tr>
<tr><td><strong>Kundenzufriedenheit</strong></td><td>Zufriedenheit der <strong>Fachbereiche</strong> als Kunden der IT</td></tr>
<tr><td><strong>Heterogenität reduzieren</strong></td><td>weniger Technologien und Systeme, Standardisierung</td></tr>
<tr><td><strong>Merger-Management</strong></td><td>IT-Landschaften bei Fusionen zusammenführen</td></tr>
<tr><td><strong>Compliance, Sicherheit, Risikomanagement</strong></td><td>zum Teil <strong>gesetzlich vorgegeben</strong> (BDSG/DSGVO, Basel II, SOX, HGB, KonTraG) und von der IT sorgfältig umzusetzen</td></tr>
</table>
<h3>Prozesskategorien des EAM</h3>
<table>
<tr><th>Kategorie</th><th>Prozesse</th></tr>
<tr><td><strong>Organisation und Richtlinien</strong></td><td>IT-Governance, Standardisierung</td></tr>
<tr><td><strong>Planung</strong></td><td>IT-Strategie, Capabilities, Portfoliomanagement</td></tr>
<tr><td><strong>Umsetzung</strong></td><td>Architektur-Governance, Service-Governance</td></tr>
<tr><td><strong>Unterstützung</strong></td><td>Modellierung, Audit (intern oder extern); Querschnittsaktivitäten, die <strong>begleitend</strong> zu allen anderen Aktivitäten laufen</td></tr>
</table>
<div class="box box--trap"><p>Modellierung ist eine <strong>Unterstützungs</strong>aktivität, <strong>keine</strong> Kernaktivität. Audits erfolgen intern <strong>oder</strong> extern, nicht „immer extern“. (Lernkontrollfrage 1.5: nur b richtig)</p></div>
`
    },
    {
      id: "portfolio",
      title: "IT-Anwendungsportfoliomanagement",
      html: `
<p class="lede">Portfoliomanagement erfasst alle Anwendungen, bewertet sie und plant daraus die künftige Anwendungslandschaft. Es ist ein Kreislauf.</p>
<h3>Der Zyklus</h3>
<ol>
<li><strong>Anwendungshandbuch</strong> erstellen und pflegen (IST-Portfolio)</li>
<li><strong>Portfolioanalyse</strong> (Bewertung)</li>
<li><strong>Bebauungsplanung</strong> (SOLL und Maßnahmen)</li>
<li><strong>Umsetzung</strong>, danach Handbuch aktualisieren → wieder von vorn</li>
</ol>
<h3>Anwendungshandbuch</h3>
<ul>
<li>Verzeichnis <strong>aller</strong> Anwendungen mit eindeutiger ID.</li>
<li>Inhalt: Metadaten (Name, Version, Hersteller), Funktion, Verantwortliche (fachlich, technisch), Schnittstellen, Kosten, Nutzer.</li>
<li><strong>Als Minimalversion beginnen</strong> und erst bei konkretem Bedarf um weitere Eigenschaften erweitern.</li>
<li>Daten müssen <strong>aktuell</strong> sein, sonst ist das Handbuch wertlos.</li>
</ul>
<div class="box box--trap"><p>„Möglichst alle Daten erfassen, damit später alles verfügbar ist“ und „müssen nicht immer aktuell sein“ sind beide <strong>falsch</strong>. Richtig: klein starten, aktuell halten. (Lernkontrollfrage 2.1)</p></div>
<h3>Portfolioanalyse</h3>
<p>Erfolgt auf Basis des im Anwendungshandbuch dokumentierten <strong>IST-Portfolios</strong>, liefert Informationen für die Bebauungsplanung und bildet die <strong>Grundlage für Investitionsentscheidungen</strong>. (Sie ist nicht die Grundlage für das Handbuch, die Reihenfolge ist umgekehrt.)</p>
<h3>Technik 1: Portfolio nach Ward/Griffiths/Peppard</h3>
<p>Übertragung der <strong>BCG-Matrix</strong> (Marktanteil-Marktwachstum) auf Anwendungen. Achsen: <strong>aktueller</strong> Beitrag zur Zielerreichung und <strong>künftiger</strong> (mittelfristiger) Beitrag.</p>
<table>
<tr><th>BCG (Produkte)</th><th>Bedeutung</th></tr>
<tr><td>Question Mark</td><td>hohes Wachstum, geringer Marktanteil</td></tr>
<tr><td>Star</td><td>hohes Wachstum, hoher Marktanteil</td></tr>
<tr><td>Cash Cow</td><td><strong>hoher Marktanteil, niedriges Wachstum</strong></td></tr>
<tr><td>Poor Dog</td><td>niedriges Wachstum, geringer Marktanteil</td></tr>
</table>
<p class="caption">Idealer Verlauf: Question Mark → Star → Cash Cow. Hohes Wachstum allein macht noch keinen Star, es braucht auch hohen Marktanteil.</p>
<table>
<tr><th>Anwendungskategorie</th><th>Merkmal</th><th>Handlungsempfehlung</th></tr>
<tr><td><strong>High Potential</strong></td><td>experimentell, künftig evtl. wichtig</td><td>erproben, nur so weit nötig integrieren, Kosten im Blick, bei Risiko aussortieren</td></tr>
<tr><td><strong>Strategisch</strong></td><td>neue, zukunftsträchtige Produkte, bereits in Wertschöpfung</td><td>schnell anpassbar halten, vertikal integrieren</td></tr>
<tr><td><strong>Kernprozesse</strong></td><td>„Arbeitstiere“, Rückgrat der Wertschöpfung</td><td>hohe Qualität und Zuverlässigkeit, aktives Kostenmanagement, Änderungen nur bei Wettbewerbsrisiko</td></tr>
<tr><td><strong>Unterstützungsprozesse</strong></td><td>nicht direkt wertschöpfend (z. B. Personal)</td><td>so wenig Aufwand wie möglich, Kandidaten für Zukauf oder Auslagerung</td></tr>
</table>
<h3>Technik 2: Metriken und Dashboards</h3>
<p>Verdichtete Kennzahlen werden grafisch dargestellt (z. B. Ampeln). Grundlage ist die <strong>kontinuierliche Messung</strong> bestimmter Werte und <strong>definierte Grenzwerte</strong>. Beispiel-Regel: Standardkonformität (Anteil der Anwendungen, die die Technologie-Standards einhalten).</p>
<h3>Technik 3 und 4: Portfolioansichten und Capabilities</h3>
<ul>
<li><strong>Portfolioansichten</strong> (nach Kleiner): Anwendungen in zweidimensionalen Diagrammen nach frei gewählten Kriterien (z. B. fachlicher Nutzen vs. technischer Zustand, Kosten als Kreisgröße).</li>
<li><strong>Capabilities</strong> (Fähigkeiten): Was muss das Unternehmen können? Abgleich der Anwendungen mit den benötigten Fähigkeiten zeigt Überinvestitionen in nicht-strategische Bereiche und noch nicht unterstützte Capabilities.</li>
</ul>
<h3>Bebauungsplanung (strategische IT-Planung)</h3>
<p>Legt den <strong>SOLL-Zustand</strong> der Anwendungslandschaft fest und plant die Maßnahmen dorthin. Ergebnis ist der <strong>Bebauungsplan</strong>. Sie basiert u. a. auf dem Anwendungshandbuch und berücksichtigt auch fachliche Trends und Marktentwicklungen.</p>
<ol>
<li><strong>Scoping</strong>: Umfang und Ziele festlegen</li>
<li><strong>Analyse</strong> des IST</li>
<li><strong>Design</strong> der Ziel-Landschaft (pro Cluster drei Ergebnistypen, z. B. Anwendung bleibt, wird abgelöst, wird neu eingeführt)</li>
<li><strong>Abstimmung</strong> mit den Beteiligten</li>
<li><strong>Umsetzungsplanung</strong> (Plan Implementation)</li>
</ol>
`
    },
    {
      id: "governance",
      title: "Architektur-Governance: Gremien, Richtlinien, Projektbegleitung",
      html: `
<p class="lede">Governance legt fest, wer was entscheidet und wie Architekturvorgaben durchgesetzt werden.</p>
<h3>Governance-Hierarchie</h3>
<p><strong>Corporate Governance</strong> → <strong>Technology Governance</strong> → <strong>IT-Governance</strong> → <strong>Architektur-Governance</strong>. Jede Ebene konkretisiert die darüberliegende.</p>
<ul>
<li><strong>Aufbauorganisation</strong>: Strukturen, Rollen, Gremien (wer).</li>
<li><strong>Ablauforganisation</strong>: Prozesse und Abläufe (wie).</li>
</ul>
<h3>Rollen und Gremien</h3>
<table>
<tr><th>Gremium</th><th>Aufgaben</th><th>Zusammensetzung</th></tr>
<tr><td><strong>IT-Komitee</strong></td><td>Steuerungsgremium: <strong>beschließt IT-Strategie und IT-Investitionsplanung</strong>, entscheidet fachliche Anforderungen und Budget; <strong>berichtet an den Gesamtvorstand</strong> bzw. dessen Vorsitzenden</td><td>Vorsitz IT-Leiter (CIO) oder Vorstand; Mitglieder aus Fachbereichen <strong>und</strong> Zentralfunktionen</td></tr>
<tr><td><strong>IT-Architekturboard</strong></td><td><strong>entscheidet über Änderungen der IT-Unternehmensarchitektur</strong> und technische Standards, <strong>überwacht die Umsetzung der IT-Strategie</strong>, hat Vorschlagsrecht zur Strategie</td><td>Vorsitz IT-Leiter <strong>oder</strong> Chefarchitekt</td></tr>
<tr><td><strong>Architekturgruppe</strong></td><td><strong>Stabsstelle</strong> (berät, gibt keine Weisungen): erarbeitet Vorschläge, Richtlinien, begleitet Projekte</td><td>IT-Unternehmensarchitekten</td></tr>
<tr><td><strong>IT-Linieneinheiten</strong></td><td>Betrieb und Entwicklung; haben Vorschlagsrecht</td><td>–</td></tr>
</table>
<h3>Wer entscheidet, wer schlägt vor?</h3>
<table>
<tr><th>Thema</th><th>entscheidet</th><th>schlägt vor</th></tr>
<tr><td>IT-Strategie</td><td>IT-Komitee</td><td>Architekturboard, Architekturgruppe</td></tr>
<tr><td>Portfolio: fachliche Anforderungen, Budget</td><td>IT-Komitee</td><td>Architekturgruppe, Linieneinheiten</td></tr>
<tr><td>IT-Architektur, technische Themen</td><td>Architekturboard</td><td>Architekturgruppe, Linieneinheiten</td></tr>
<tr><td>Standards und Richtlinien</td><td>Architekturboard</td><td>Architekturgruppe</td></tr>
</table>
<div class="box box--trap"><p>„IT-Komitee nur aus IT-Vertretern“: falsch, auch Fachbereiche. „Architekturboard wird immer vom Chefarchitekten geleitet“: falsch, auch der IT-Leiter kann den Vorsitz haben. (Lernkontrollfragen 3.1 und 3.2)</p></div>
<h3>Lebenszyklus von Richtlinien</h3>
<p><strong>Bedarf erkennen → Richtlinie entwerfen → abstimmen → kommunizieren → durchsetzen → aktualisieren → abschaffen</strong>.</p>
<ul>
<li>Beim Entwurf: <strong>nutzerorientiert</strong> und <strong>ergebnisorientiert</strong> formulieren, also das <strong>WAS</strong> vorgeben, nicht das WIE.</li>
<li>Den Input relevanter Stakeholder aufnehmen: Erfolg hängt maßgeblich von <strong>breiter Akzeptanz</strong> ab.</li>
<li><strong>Formelle Verabschiedung</strong> durch ein Leitungsgremium gibt die Legitimation zur Durchsetzung.</li>
<li>Bestehende Richtlinien <strong>periodisch überprüfen</strong> und anpassen oder abschaffen.</li>
</ul>
<h3>Projektbegleitung</h3>
<table>
<tr><th>Termin</th><th>Inhalt</th></tr>
<tr><td><strong>Architektur-Kick-off</strong></td><td>bei Projektstart zwischen Unternehmensarchitekt und Projektarchitekt; Ziel: <strong>Kooperationsbereitschaft</strong> herstellen (beratende Rolle statt „Wachhund“), kritische Punkte, relevante Schnittstellen und Richtlinien benennen; Ergebnis: <strong>Protokoll</strong></td></tr>
<tr><td><strong>Architektur-Jour-fixe</strong></td><td>regelmäßig: Aufgabenliste weiterführen, Risiken, Schnittstellen und Richtlinien aktualisieren, <strong>Ergebnisse und Verbesserungsvorschläge</strong> besprechen, <strong>allgemeiner Austausch</strong> über Änderungen im Umfeld und die <strong>Managementunterstützung</strong> gegenüber dem Projekt</td></tr>
<tr><td><strong>Retrospektive</strong></td><td>am Ende: Konflikte, Erfolge, offene Punkte, Lehren</td></tr>
</table>
<p><strong>Abhängigkeiten zu anderen Systemen</strong> gelten als <strong>Risikofaktoren</strong>: sie können sich im Projektverlauf ändern (z. B. wenn andere Projekte Schnittstellen ändern) und werden von der Architekturgruppe kontinuierlich thematisiert. Für Abweichungen vom Bebauungsplan oder von Standards braucht es festgelegte <strong>Eskalationswege</strong>.</p>
`
    },
    {
      id: "modellierung",
      title: "Modellierung von IT-Unternehmensarchitekturen",
      html: `
<p class="lede">Modelle veranschaulichen und unterstützen die Kommunikation. Sie sind Mittel zum Zweck, nicht das Ziel des Architekturmanagements.</p>
<h3>Grundsätze</h3>
<ul>
<li>Modellierung ist eine <strong>unterstützende Aktivität</strong>; ein Modell allein ist noch kein Architekturmanagement.</li>
<li>Modelle erst erstellen, <strong>wenn klar ist, welchen Zweck sie erfüllen</strong>: Wer nutzt es? Welche Frage beantwortet es? Wer pflegt es danach?</li>
<li>Modelle dienen der Veranschaulichung <strong>und</strong> der Kommunikation.</li>
<li>Zielgruppen: <strong>Top-Management</strong> (strategisch, verdichtet), <strong>Fachbereiche</strong>, <strong>IT</strong> (operativ, detailliert).</li>
</ul>
<h3>Zachman-Framework</h3>
<p>Eine <strong>Ontologie</strong> bzw. ein Klassifikationsschema (Meta-Modell) für Architekturbeschreibungen, <strong>keine Methode</strong> (es sagt nicht, wie man vorgeht).</p>
<table>
<tr><th>Zeilen (Perspektiven)</th><th>Spalten (Fragen)</th></tr>
<tr><td>Scope (Kontext) · Enterprise (Geschäft) · System (logisch) · Technology (physisch) · Components (Detail) · Functioning (laufendes Unternehmen)</td><td>Data / <strong>What</strong> · Function / <strong>How</strong> · Network / <strong>Where</strong> · People / <strong>Who</strong> · Time / <strong>When</strong> · Motivation / <strong>Why</strong></td></tr>
</table>
<h3>Darstellungsformen</h3>
<table>
<tr><th>Darstellung</th><th>Zeigt</th><th>Merkmal</th></tr>
<tr><td><strong>Prozesslandkarte</strong></td><td>Steuerungs-, Kern- und Unterstützungsprozesse</td><td><strong>sehr hohe Abstraktion</strong>; Prozesssymbol (Pfeil) ist <strong>nicht standardisiert</strong>; keine Anwendungen</td></tr>
<tr><td><strong>Prozessunterstützungskarte</strong></td><td>Prozesse × Organisationseinheiten, in den Zellen die unterstützenden Anwendungen</td><td>Variante mit Teilprozessen; zeigt <strong>Heterogenität</strong> und Lücken</td></tr>
<tr><td><strong>Geschäftsprozessmodelle</strong></td><td>Abläufe im Detail</td><td>eEPK, BPMN</td></tr>
<tr><td><strong>Clusterkarte</strong></td><td>Zugehörigkeit von Anwendungen zu <strong>logischen Einheiten</strong> (Standorte, Abteilungen, Domänen)</td><td>kein Standard; Clusterkriterium frei wählbar</td></tr>
<tr><td><strong>Geschäftsobjektmodell</strong></td><td>fachliche Objekte und ihre Beziehungen</td><td>UML-Klassendiagramm, ER-Modell</td></tr>
<tr><td><strong>Intervallkarte</strong></td><td>Lebenszyklen und <strong>Dauer</strong> (z. B. von Änderungsprojekten, Einsatzzeiträumen)</td><td>Zeitachse</td></tr>
<tr><td><strong>Blueprint-Grafik</strong></td><td>erlaubte Technologien pro Kategorie</td><td>grün = Standard, gelb = auslaufend/Ausnahme, rot = nicht erlaubt; veranschaulicht Entscheidungen</td></tr>
<tr><td><strong>Standardkonformitätsübersicht</strong></td><td>wie weit Anwendungen den Standards entsprechen</td><td>Clusterkarte mit eingefärbten Elementen (IST), <strong>wie</strong> die Blueprint-Grafik; veranschaulicht Entscheidungen; aber <strong>nicht</strong> dasselbe wie die Blueprint-Grafik</td></tr>
<tr><td><strong>Informationsflussgrafik</strong></td><td>Datenflüsse und Schnittstellen zwischen Anwendungen</td><td>Kästen und Pfeile</td></tr>
<tr><td><strong>Bebauungsplan-Grafik</strong></td><td>IST und SOLL der Landschaft</td><td>grün = bleibt Standard, rot = wird geändert/abgelöst, gelb = geplant/neu</td></tr>
<tr><td>Komponenten-, Sequenzdiagramm, Datenschema</td><td>Software-Ebene</td><td>UML, Datenbankmodelle</td></tr>
</table>
<div class="box box--trap"><p>Die Prozesslandkarte zeigt <strong>nicht</strong>, welche Anwendungen welche Prozesse unterstützen (das macht die Prozessunterstützungskarte). Clusterkarten clustern <strong>nicht immer</strong> nach Standort. (Lernkontrollfragen 4.2 und 4.4)</p></div>
`
    },
    {
      id: "togaf",
      title: "Frameworks am Beispiel von TOGAF",
      html: `
<p class="lede">Frameworks sammeln Best Practices. Man nutzt sie als Vorlage oder Checkliste und passt sie an das eigene Unternehmen an.</p>
<h3>Was Frameworks sind</h3>
<ul>
<li>dokumentieren <strong>Best Practices</strong> zur Einführung, Gestaltung und Überwachung von IT-Architekturen,</li>
<li>dienen als <strong>Vorlage</strong> für unternehmensspezifische Vorgehen, <strong>nicht</strong> als vollständig umzusetzende Vorgabe,</li>
<li>enthalten <strong>Vorgehensmodelle</strong> (WIE wird Architekturmanagement betrieben?) und <strong>Strukturierungshilfen</strong> (WAS: Unterteilung der Architektur in handhabbare Einheiten),</li>
<li>sind meist <strong>domänenspezifisch</strong>, keine Universallösung, und enthalten nie alles, was ein Unternehmen braucht,</li>
<li>sind selbst Modelle.</li>
</ul>
<h3>Kategorien</h3>
<table>
<tr><th>Kategorie</th><th>Beispiele</th></tr>
<tr><td>Regierung / Behörden</td><td>FEAF, TEAF, QGEAF (dienen auch anderen als Vorlage)</td></tr>
<tr><td>Management</td><td>ARIS, TOGAF, Zachman</td></tr>
<tr><td>Militär</td><td>NAF (NATO), DoDAF (US-Verteidigung)</td></tr>
<tr><td>Fertigung</td><td>CIMOSA, GIM</td></tr>
<tr><td>Technologisch</td><td>RM-ODP, HIF</td></tr>
<tr><td>Interoperabilität</td><td>EIF, SAGA</td></tr>
<tr><td>Ergänzend</td><td>EAMMF, ISO/IEC 42010</td></tr>
</table>
<div class="box box--trap"><p>„Es gibt weltweit nur 7 relevante Frameworks“: falsch. Richtig sind laut Musterlösung die beiden anderen Aussagen: Frameworks lassen sich in Kategorien einteilen, und Behörden-Frameworks sind Vorschriften für ihren speziellen Kontext. (Lernkontrollfrage 5.3: b und c)</p></div>
<h3>TOGAF</h3>
<ul>
<li><strong>The Open Group Architecture Framework</strong>, seit <strong>1995</strong> von The Open Group, basiert auf <strong>TAFIM</strong> (US-Verteidigungsministerium), Version 9.2; Marktführer; enthält keine konkreten Vorlagen.</li>
<li><strong>Sieben Teile</strong>: Einführung, <strong>ADM</strong>, ADM-Richtlinien und Techniken, Content Framework, Enterprise Continuum und Werkzeuge, Referenzmodelle, Architecture Capability Framework.</li>
</ul>
<h3>Architekturebenen in TOGAF</h3>
<p><strong>Geschäftsarchitektur</strong> → <strong>Informationssystemarchitektur</strong> (Daten- und Anwendungsarchitektur) → <strong>Technologiearchitektur</strong> (Infrastruktur). Die Ebenen bauen <strong>aufeinander auf</strong>: jede stellt Anforderungen an die darunterliegende (z. B. Datenarchitektur an die Infrastruktur).</p>
<h3>ADM: Architecture Development Method</h3>
<table>
<tr><th>Phase</th><th>Inhalt</th></tr>
<tr><td><strong>Preliminary</strong></td><td>Vorbereitung: Rahmen, Prinzipien, Organisation</td></tr>
<tr><td><strong>A</strong> Architecture Vision</td><td>Vision, Stakeholder, Scope, Freigabe</td></tr>
<tr><td><strong>B</strong> Business Architecture</td><td>Geschäftsarchitektur</td></tr>
<tr><td><strong>C</strong> Information Systems Architecture</td><td>Daten- und Anwendungsarchitektur</td></tr>
<tr><td><strong>D</strong> Technology Architecture</td><td>Technologiearchitektur</td></tr>
<tr><td><strong>E</strong> Opportunities &amp; Solutions</td><td>Lösungsoptionen, Arbeitspakete</td></tr>
<tr><td><strong>F</strong> Migration Planning</td><td>Migrationsplan</td></tr>
<tr><td><strong>G</strong> Implementation Governance</td><td>Umsetzung überwachen</td></tr>
<tr><td><strong>H</strong> Architecture Change Management</td><td>Änderungen steuern, neuen Zyklus anstoßen</td></tr>
<tr><td><em>Mitte</em></td><td><strong>Requirements Management</strong>: zentral, mit allen Phasen verbunden</td></tr>
</table>
<div class="box box--exam"><p>Das <strong>Architekturzielbild</strong> entsteht in den Phasen <strong>B, C und D</strong>, separat pro Ebene, beginnend mit der Geschäftsarchitektur, mit einem in TOGAF beschriebenen Vorgehen, das je Ebene durchlaufen wird. (Lernkontrollfrage 5.5: a, b, c richtig)</p></div>
`
    },
    {
      id: "referenz",
      title: "Referenzmodelle und Musterkataloge",
      html: `
<p class="lede">Referenzmodelle sind wiederverwendbare Vorlagen, mit denen man Architekturen gestalten und bewerten kann.</p>
<h3>Referenzmodelle</h3>
<ul>
<li>können genutzt werden, um Architekturen zu <strong>gestalten und zu bewerten</strong>,</li>
<li>sind <strong>nicht immer</strong> Teil eines Frameworks,</li>
<li>eignen sich für technische <strong>und</strong> fachliche Architekturen.</li>
</ul>
<h3>TOGAF Technical Reference Model (TRM)</h3>
<p>Beschreibt eine generische Anwendungsplattform, von oben nach unten:</p>
<ol>
<li><strong>Application Software</strong>: Business Applications und Infrastructure Applications</li>
<li><strong>Application Platform Interface</strong></li>
<li><strong>Application Platform</strong>: Menge anwendungsübergreifender Dienste, die konkrete Anwendungen benötigen</li>
<li><strong>Communications Infrastructure Interface</strong></li>
<li><strong>Communications Infrastructure</strong>: physische und logische Vernetzung von Systemen</li>
</ol>
<p class="caption">Laut Lernkontrollfrage 6.2 ist „besteht aus vier Hauptelementen“ falsch; richtig sind die Aussagen zur Anwendungsplattform und zur Kommunikationsinfrastruktur.</p>
<p><strong>III-RM</strong> (Integrated Information Infrastructure Reference Model): zweites TOGAF-Referenzmodell, Fokus auf Informationsflüsse und Integration (Boundaryless Information Flow).</p>
<h3>EAM Pattern Catalog (TU München)</h3>
<p>Ein Musterkatalog mit erprobten Lösungen für wiederkehrende Probleme im EAM, enthält konkrete Maßnahmen und Aktivitäten zur Gestaltung des Architekturmanagements; <strong>keine</strong> TOGAF-Erweiterung.</p>
<table>
<tr><th>Mustertyp</th><th>Inhalt</th></tr>
<tr><td><strong>C-Patterns</strong>: Management Concerns</td><td>Ziele, Probleme, Herausforderungen beim Management der Unternehmensarchitektur</td></tr>
<tr><td><strong>M-Patterns</strong>: Methodologies</td><td>Vorgehensweisen, um ein Concern zu adressieren</td></tr>
<tr><td><strong>V-Patterns</strong>: Viewpoints</td><td>Darstellungsformen; unterstützen konkrete Vorgehensweisen und die <strong>Kommunikation mit Stakeholdern</strong></td></tr>
<tr><td><strong>I-Patterns</strong>: Information Models</td><td>Informationsmodelle, die die Daten für die Viewpoints beschreiben</td></tr>
</table>
<p>Die Mustertypen hängen voneinander ab: Concern → Methode → Viewpoint → Informationsmodell.</p>
`
    },
    {
      id: "probeklausur",
      title: "Probeklausur (45 Min.): Lösungen",
      html: `
<p class="lede">Probeklausur IT-Architekturmanagement, 45 Minuten, 45 Punkte: fünf Multiple-Choice-Aufgaben mit je 3 Punkten und fünf offene Aufgaben mit zusammen 30 Punkten. Erst selbst schriftlich beantworten, dann vergleichen.</p>
<div class="box"><p><strong>Selbst erstellte Lösungen.</strong> Die Probeklausur kam ohne Musterlösung. Alle Antworten hier sind aus Skript und Vorlesungsfolien abgeleitet und keine offizielle Musterlösung des Prüfers.</p></div>
<p>Die fünf Multiple-Choice-Aufgaben stehen auch im Quiz (Kapitel „Probeklausur“). Bei allen ist genau <strong>eine</strong> Antwort richtig.</p>

<h3>Aufgabe 1 · TOGAF: Ebene nach der Datenarchitektur (3 P.)</h3>
<p><strong>Anwendungsarchitektur.</strong> TOGAF ordnet die Ebenen so: Geschäftsarchitektur → Datenarchitektur → Anwendungsarchitektur → Technologie-/Infrastrukturarchitektur. Daten- und Anwendungsarchitektur bilden zusammen die Informationssystemarchitektur (ADM-Phase C). „Informationsarchitektur“ ist keine eigene TOGAF-Ebene.</p>

<h3>Aufgabe 2 · Projektbegleitung: Korrekturen und Verbesserungsvorschläge (3 P.)</h3>
<p><strong>Architektur-Jour-fixe.</strong> Der Jour fixe läuft regelmäßig und projektbegleitend. Dort werden neue Risiken und mögliche Korrekturen und Verbesserungsvorschläge identifiziert. Der Kick-off liegt am Projektstart (Kooperation, kritische Punkte, Richtlinien), die Retrospektive am Ende (Lessons Learned).</p>

<h3>Aufgabe 3 · IT-Komitee und IT-Strategie (3 P.)</h3>
<p><strong>entscheidet.</strong> Das IT-Komitee beschließt die IT-Strategie und die IT-Investitionsplanung. Vorschläge zur IT-Strategie kommen vom IT-Architekturboard und von der Architekturgruppe.</p>

<h3>Aufgabe 4 · Welche Prozesse werden durch welche Anwendungen unterstützt? (3 P.)</h3>
<p><strong>Prozessunterstützungskarte.</strong> Sie zeigt Prozesse mal Organisationseinheiten, in den Zellen stehen die unterstützenden Anwendungen. Die Clusterkarte gruppiert Anwendungen nach logischen Einheiten, die Informationsflussgrafik zeigt Schnittstellen, die Standardkonformitätsübersicht die Einhaltung von Standards.</p>

<h3>Aufgabe 5 · TOGAF TRM: Operating System Services (3 P.)</h3>
<p><strong>Application Platform.</strong> Die Anwendungsplattform bündelt die anwendungsübergreifenden Dienste, die konkrete Anwendungen brauchen, darunter Operating System Services, Data Management, Network Services und Security Services. Das Application Platform Interface ist nur die Schnittstelle dazu.</p>

<h3>Aufgabe 6 · Bewertung von Anwendungen mit der Portfolioanalyse (4 P.)</h3>
<ul>
<li><strong>Grundlage</strong> ist das im Anwendungshandbuch dokumentierte <strong>IST-Portfolio</strong>.</li>
<li>Jede Anwendung wird nach <strong>Kriterien</strong> bewertet, etwa Beitrag zu den Geschäftszielen (fachlicher Nutzen), technischer Zustand, Kosten und Risiko.</li>
<li><strong>Techniken</strong>: Portfolio nach <strong>Ward/Griffiths/Peppard</strong> (aktueller gegen künftigen Beitrag → High Potential, strategisch, Kernprozesse, Unterstützungsprozesse, jeweils mit Handlungsempfehlung), BCG-Matrix (Question Mark, Star, Cash Cow, Poor Dog), Portfolioansichten mit frei gewählten Achsen, Metriken und Dashboards mit Grenzwerten, Abgleich mit Capabilities.</li>
<li><strong>Ergebnis</strong>: Handlungsempfehlungen je Anwendung (ausbauen, halten, ablösen, auslagern). Die Analyse liefert Informationen für die <strong>Bebauungsplanung</strong> und ist Grundlage für <strong>Investitionsentscheidungen</strong>.</li>
</ul>

<h3>Aufgabe 7 · Drei wichtige Rollen und Gremien mit je einer Aufgabe (6 P.)</h3>
<table>
<tr><th>Rolle / Gremium</th><th>Aufgabe (eine reicht)</th></tr>
<tr><td><strong>IT-Komitee</strong></td><td>beschließt die IT-Strategie und die IT-Investitionsplanung (fachliche und wirtschaftliche Steuerung)</td></tr>
<tr><td><strong>IT-Architekturboard</strong></td><td>entscheidet über Änderungen der IT-Unternehmensarchitektur und Standards, überwacht die Umsetzung der IT-Strategie (technische Steuerung)</td></tr>
<tr><td><strong>Architekturgruppe</strong> mit Chefarchitekt</td><td>erarbeitet Richtlinien und Vorschläge und begleitet Projekte (Kick-off, Jour fixe, Retrospektive)</td></tr>
</table>
<p class="caption">Alternativ zählt auch der <strong>IT-Vorstand/CIO</strong>: verantwortet die IT-Unternehmensarchitektur und vertritt die IT im Gesamtvorstand.</p>

<h3>Aufgabe 8 · Kategorien der Aktivitäten und Prozesse im EAM mit je einem Beispiel (8 P.)</h3>
<table>
<tr><th>Kategorie</th><th>Beispiel</th></tr>
<tr><td><strong>Organisation und Richtlinien</strong></td><td>IT-Governance, Standardisierung (z. B. Technologiestandards festlegen)</td></tr>
<tr><td><strong>Planung</strong></td><td>IT-Strategie, Capabilities, Anwendungsportfoliomanagement</td></tr>
<tr><td><strong>Umsetzung</strong></td><td>Architektur-Governance (Projektbegleitung), Service-Governance</td></tr>
<tr><td><strong>Unterstützung</strong></td><td>Modellierung, Audit (intern oder extern)</td></tr>
</table>
<p class="caption">Vier Kategorien × 2 Punkte: Kategorie nennen und ein passendes Beispiel.</p>

<h3>Aufgabe 9 · Hauptelemente der Dokumentation von TOGAF (6 P.)</h3>
<p>TOGAF (Version 9.2) besteht aus <strong>sieben Teilen</strong>:</p>
<ol>
<li><strong>Introduction</strong>: Einführung, Begriffe, Konzepte</li>
<li><strong>Architecture Development Method (ADM)</strong>: Kern, Phasen Preliminary und A bis H mit Requirements Management in der Mitte</li>
<li><strong>ADM Guidelines and Techniques</strong>: Richtlinien und Techniken zur Anwendung des ADM</li>
<li><strong>Architecture Content Framework</strong>: Artefakte, Deliverables, Building Blocks</li>
<li><strong>Enterprise Continuum and Tools</strong>: Ablage und Klassifikation von Architekturergebnissen</li>
<li><strong>TOGAF Reference Models</strong>: TRM und III-RM</li>
<li><strong>Architecture Capability Framework</strong>: Organisation, Rollen und Prozesse, um Architekturarbeit im Unternehmen zu betreiben</li>
</ol>

<h3>Aufgabe 10 · Drei zentrale Begriffe (6 P.)</h3>
<ul>
<li><strong>IT-Architekturmanagement</strong> (Enterprise Architecture Management, EAM): eine Managementfunktion, die die IT-Unternehmensarchitektur gestaltet, dokumentiert, analysiert, plant und durchsetzt. Ziel ist, die IT möglichst passgenau am Geschäftsmodell und an der Geschäftsstrategie auszurichten (Business-IT-Alignment).</li>
<li><strong>IT-Infrastruktur</strong>: die technische Basis, auf der Anwendungen laufen: Hardware, Rechenzentren, Netze, Betriebssysteme, Datenbanken, Middleware und Basisdienste. Sie wird oft als gemeinsame Plattform für viele Anwendungen bereitgestellt.</li>
<li><strong>IT-Management</strong>: alle Aufgaben zur Planung, Steuerung und Kontrolle der IT eines Unternehmens, zum Beispiel IT-Strategie, IT-Governance, Sourcing, Budget und Controlling, Betrieb sowie Compliance, Sicherheit und Risikomanagement. IT-Architekturmanagement ist ein Teil davon.</li>
</ul>
`
    }
  ],
  cards: [
    { ch: "begriffe", q: "Wofür wird der Begriff IT-Architektur verwendet?", a: "Für Aktivitäten (Struktur entscheiden), für die Ergebnisse eines Architekten und für das Berufsfeld." },
    { ch: "begriffe", q: "Facharchitektur vs. Softwarearchitektur vs. IT-Unternehmensarchitektur?", a: "Fach: Prozesse und Geschäftsobjekte. Software: Aufbau eines Systems. Unternehmensarchitektur: Gesamtheit aller Anwendungen, Daten, Infrastruktur." },
    { ch: "begriffe", q: "Was ist EAM?", a: "Eine Managementfunktion, die die IT-Landschaft am Geschäftsmodell ausrichtet: gestalten, dokumentieren, analysieren, planen, durchsetzen." },
    { ch: "begriffe", q: "Wie hängen Geschäftsstrategie, IT-Strategie und EAM zusammen?", a: "IT-Strategie wird aus der Geschäftsstrategie abgeleitet und gibt den Rahmen für EAM. EAM führt vom IST zum SOLL." },
    { ch: "begriffe", q: "An wen berichtet der IT-Unternehmensarchitekt?", a: "Direkt an den CIO." },
    { ch: "begriffe", q: "Nenne die Ziele des EAM.", a: "Business-IT-Alignment, Kostenmanagement, Sourcing, Time-to-Market, Kundenzufriedenheit (Fachbereiche), Heterogenität senken, Merger-Management, Compliance/Sicherheit/Risiko." },
    { ch: "begriffe", q: "Was bestimmen Sourcing-Strategien?", a: "Wie stark externe Dienstleister einbezogen werden und welche Systeme selbst erstellt oder beschafft werden." },
    { ch: "begriffe", q: "Welche Gesetze/Regeln betreffen Compliance im EAM?", a: "z. B. BDSG/DSGVO, Basel II, SOX, HGB, KonTraG." },
    { ch: "begriffe", q: "Die vier Prozesskategorien des EAM?", a: "Organisation & Richtlinien, Planung, Umsetzung, Unterstützung." },
    { ch: "begriffe", q: "Was gehört zur Kategorie Unterstützung?", a: "Modellierung und Audit (intern oder extern): Querschnittsaktivitäten begleitend zu allen anderen." },
    { ch: "portfolio", q: "Der Zyklus des Portfoliomanagements?", a: "Anwendungshandbuch → Portfolioanalyse → Bebauungsplanung → Umsetzung → Handbuch aktualisieren." },
    { ch: "portfolio", q: "Wie sollte man ein Anwendungshandbuch anlegen?", a: "Als Minimalversion starten, bei Bedarf erweitern, stets aktuell halten, eindeutige IDs." },
    { ch: "portfolio", q: "Was leistet die Portfolioanalyse?", a: "Bewertet das IST-Portfolio, liefert Informationen für die Bebauungsplanung und ist Grundlage für Investitionsentscheidungen." },
    { ch: "portfolio", q: "Die vier BCG-Felder?", a: "Question Mark, Star, Cash Cow, Poor Dog." },
    { ch: "portfolio", q: "Was ist eine Cash Cow?", a: "Hoher Marktanteil, niedriges Wachstum." },
    { ch: "portfolio", q: "Achsen der Ward/Griffiths/Peppard-Matrix?", a: "Aktueller und künftiger Beitrag der Anwendung zur Zielerreichung." },
    { ch: "portfolio", q: "Die vier Anwendungskategorien nach Ward/Griffiths/Peppard?", a: "High Potential, strategisch, Kernprozesse, Unterstützungsprozesse." },
    { ch: "portfolio", q: "Umgang mit Anwendungen für Unterstützungsprozesse?", a: "So wenig Aufwand wie möglich; Kandidaten für Zukauf oder Auslagerung." },
    { ch: "portfolio", q: "Umgang mit Kernprozess-Anwendungen?", a: "Hohe Qualität und Zuverlässigkeit, aktives Kostenmanagement, Änderungen nur bei Wettbewerbsrisiko." },
    { ch: "portfolio", q: "Worauf beruhen Metriken und Dashboards?", a: "Kontinuierliche Messung und definierte Grenzwerte; verdichtete Kennzahlen grafisch dargestellt." },
    { ch: "portfolio", q: "Wozu dienen Capabilities in der Portfolioanalyse?", a: "Abgleich mit benötigten Fähigkeiten: Überinvestitionen und unterstützungslose Capabilities erkennen." },
    { ch: "portfolio", q: "Die Schritte der Bebauungsplanung?", a: "Scoping, Analyse, Design (Ziellandschaft), Abstimmung, Umsetzungsplanung." },
    { ch: "governance", q: "Governance-Hierarchie?", a: "Corporate → Technology → IT → Architektur-Governance." },
    { ch: "governance", q: "Aufbau- vs. Ablauforganisation?", a: "Aufbau: Strukturen, Rollen, Gremien. Ablauf: Prozesse." },
    { ch: "governance", q: "Aufgaben des IT-Komitees?", a: "Beschließt IT-Strategie und Investitionsplanung, entscheidet fachliche Anforderungen und Budget, berichtet an den Gesamtvorstand." },
    { ch: "governance", q: "Wer sitzt im IT-Komitee?", a: "Vorsitz IT-Leiter oder Vorstand; Vertreter der Fachbereiche und Zentralfunktionen (nicht nur IT)." },
    { ch: "governance", q: "Aufgaben des IT-Architekturboards?", a: "Entscheidet Architekturänderungen und Standards, überwacht die Umsetzung der IT-Strategie, Vorschlagsrecht zur Strategie." },
    { ch: "governance", q: "Wer leitet das Architekturboard?", a: "IT-Leiter oder Chefarchitekt (nicht immer der Chefarchitekt)." },
    { ch: "governance", q: "Was ist die Architekturgruppe?", a: "Stabsstelle der Unternehmensarchitekten: berät, schlägt vor, begleitet Projekte, gibt keine Weisungen." },
    { ch: "governance", q: "Wer entscheidet die IT-Strategie, wer technische Standards?", a: "IT-Strategie: IT-Komitee. Standards/Architektur: Architekturboard." },
    { ch: "governance", q: "Lebenszyklus einer Richtlinie?", a: "Bedarf erkennen, entwerfen, abstimmen, kommunizieren, durchsetzen, aktualisieren, abschaffen." },
    { ch: "governance", q: "Wie formuliert man eine Richtlinie?", a: "Nutzer- und ergebnisorientiert (WAS, nicht WIE), Stakeholder-Input aufnehmen, formell verabschieden." },
    { ch: "governance", q: "Ziel des Architektur-Kick-offs?", a: "Kooperationsbereitschaft herstellen; kritische Punkte, Schnittstellen, Richtlinien benennen; Protokoll." },
    { ch: "governance", q: "Ziel des Architektur-Jour-fixe?", a: "Ergebnisse und Verbesserungsvorschläge besprechen, Risiken/Schnittstellen aktualisieren, allgemeiner Austausch inkl. Managementunterstützung." },
    { ch: "governance", q: "Wie gelten Abhängigkeiten zu anderen Systemen?", a: "Als Risikofaktoren; sie können sich ändern und werden kontinuierlich thematisiert." },
    { ch: "modellierung", q: "Wann sollte man ein Architekturmodell erstellen?", a: "Erst wenn klar ist, welchen Zweck es erfüllt, wer es nutzt und wer es pflegt." },
    { ch: "modellierung", q: "Was ist das Zachman-Framework?", a: "Eine Ontologie/ein Klassifikationsschema mit 6 Perspektiven × 6 Fragen; keine Methode." },
    { ch: "modellierung", q: "Die sechs Spalten von Zachman?", a: "What (Data), How (Function), Where (Network), Who (People), When (Time), Why (Motivation)." },
    { ch: "modellierung", q: "Die sechs Zeilen von Zachman?", a: "Scope, Enterprise, System, Technology, Components, Functioning." },
    { ch: "modellierung", q: "Was zeigt eine Prozesslandkarte?", a: "Steuerungs-, Kern- und Unterstützungsprozesse auf sehr hoher Abstraktion; Symbol nicht standardisiert." },
    { ch: "modellierung", q: "Was zeigt eine Prozessunterstützungskarte?", a: "Welche Anwendungen welche Prozesse in welchen Organisationseinheiten unterstützen; zeigt Heterogenität." },
    { ch: "modellierung", q: "Was zeigt eine Clusterkarte?", a: "Zugehörigkeit von Anwendungen zu logischen Einheiten (Standort, Abteilung, Domäne)." },
    { ch: "modellierung", q: "Was zeigt eine Intervallkarte?", a: "Dauer und Zeiträume, z. B. von Änderungsprojekten." },
    { ch: "modellierung", q: "Was zeigt eine Blueprint-Grafik?", a: "Erlaubte Technologien: grün Standard, gelb Ausnahme/auslaufend, rot nicht erlaubt." },
    { ch: "modellierung", q: "Standardkonformitätsübersicht?", a: "Clusterkarte mit eingefärbten Elementen, zeigt die Standardeinhaltung im IST und veranschaulicht Entscheidungen." },
    { ch: "modellierung", q: "Farben im Bebauungsplan?", a: "Grün Standard/bleibt, rot wird geändert/abgelöst, gelb geplant." },
    { ch: "togaf", q: "Was enthalten Frameworks?", a: "Best Practices: Vorgehensmodelle (WIE) und Strukturierungshilfen (WAS); als Vorlage, nicht vollständig umzusetzen." },
    { ch: "togaf", q: "Framework-Kategorien mit Beispiel?", a: "Behörden (FEAF), Management (TOGAF, ARIS, Zachman), Militär (DoDAF, NAF), Fertigung (CIMOSA), Technologie (RM-ODP), Interoperabilität (EIF, SAGA), ergänzend (ISO/IEC 42010)." },
    { ch: "togaf", q: "TOGAF: Herkunft?", a: "The Open Group, seit 1995, basiert auf TAFIM (US DoD), Version 9.2." },
    { ch: "togaf", q: "Die sieben Teile von TOGAF?", a: "Einführung, ADM, Richtlinien & Techniken, Content Framework, Enterprise Continuum & Tools, Referenzmodelle, Capability Framework." },
    { ch: "togaf", q: "Architekturebenen in TOGAF?", a: "Geschäft → Informationssysteme (Daten + Anwendungen) → Technologie; aufeinander aufbauend." },
    { ch: "togaf", q: "Die ADM-Phasen?", a: "Preliminary, A Vision, B Business, C Informationssysteme, D Technologie, E Lösungen, F Migration, G Governance, H Change; Mitte: Requirements Management." },
    { ch: "togaf", q: "In welchen ADM-Phasen entsteht das Architekturzielbild?", a: "B, C und D." },
    { ch: "referenz", q: "Wozu Referenzmodelle?", a: "Architekturen gestalten und bewerten; fachlich wie technisch; nicht immer Teil eines Frameworks." },
    { ch: "referenz", q: "Elemente des TOGAF TRM?", a: "Application Software (Business/Infrastructure Apps), Application Platform Interface, Application Platform, Communications Infrastructure Interface, Communications Infrastructure." },
    { ch: "referenz", q: "Was ist das III-RM?", a: "Integrated Information Infrastructure Reference Model von TOGAF: Informationsflüsse und Integration." },
    { ch: "referenz", q: "Die vier Mustertypen des EAM Pattern Catalog?", a: "C-Patterns (Concerns), M-Patterns (Methoden), V-Patterns (Viewpoints), I-Patterns (Informationsmodelle)." },
    { ch: "referenz", q: "Was sind Management Concerns?", a: "Ziele, Probleme oder Herausforderungen beim Management der Unternehmensarchitektur." },
    { ch: "referenz", q: "Wozu dienen Viewpoints?", a: "Darstellungsformen; unterstützen Vorgehensweisen und die Kommunikation mit Stakeholdern." },
    { ch: "probeklausur", q: "Probeklausur: Wie bewertet man Anwendungen mit der Portfolioanalyse? (4 P.)", a: "Basis: IST-Portfolio aus dem Anwendungshandbuch. Bewertung nach Kriterien (fachlicher Nutzen, technischer Zustand, Kosten, Risiko) mit Techniken wie Ward/Griffiths/Peppard, BCG-Matrix, Portfolioansichten, Metriken/Dashboards. Ergebnis: Handlungsempfehlungen, Input für Bebauungsplanung und Investitionsentscheidungen." },
    { ch: "probeklausur", q: "Probeklausur: Die 3 wichtigsten Rollen/Gremien der Architektur-Governance mit je einer Aufgabe? (6 P.)", a: "IT-Komitee: beschließt IT-Strategie und Investitionsplanung. IT-Architekturboard: entscheidet Architekturänderungen und Standards, überwacht die Strategieumsetzung. Architekturgruppe/Chefarchitekt: erarbeitet Richtlinien, begleitet Projekte." },
    { ch: "probeklausur", q: "Probeklausur: Kategorien der Aktivitäten im EAM mit je einem Beispiel? (8 P.)", a: "Organisation & Richtlinien (Standardisierung), Planung (IT-Strategie, Portfoliomanagement), Umsetzung (Architektur-Governance/Projektbegleitung), Unterstützung (Modellierung, Audit)." },
    { ch: "probeklausur", q: "Probeklausur: Hauptelemente der TOGAF-Dokumentation? (6 P.)", a: "Introduction, ADM, ADM Guidelines & Techniques, Architecture Content Framework, Enterprise Continuum & Tools, Reference Models (TRM, III-RM), Architecture Capability Framework." },
    { ch: "probeklausur", q: "Probeklausur: IT-Architekturmanagement, IT-Infrastruktur, IT-Management? (6 P.)", a: "EAM: Managementfunktion, die die Unternehmensarchitektur gestaltet, dokumentiert, analysiert, plant, durchsetzt (Business-IT-Alignment). Infrastruktur: technische Basis (Hardware, Netze, Betriebssysteme, Middleware, Rechenzentren). IT-Management: Planung, Steuerung, Kontrolle der gesamten IT (Strategie, Governance, Sourcing, Budget, Betrieb, Compliance)." }
  ],
  quiz: [
    { ch: "begriffe", q: "LKF 1.1 · Der Begriff IT-Architektur …", o: ["wird verwendet, um Aktivitäten zu kennzeichnen, in denen entschieden wird, wie ein System strukturiert und aufgebaut ist.", "wird verwendet, um die Menge von Ergebnissen zu beschreiben, für die ein IT-Architekt verantwortlich ist.", "wird verwendet, um das Berufsfeld von IT-Architekten zu bezeichnen."], a: [0, 1, 2], fixed: true, e: "Alle drei Verwendungen sind richtig." },
    { ch: "begriffe", q: "LKF 1.2 · Enterprise Architecture Management (EAM) …", o: ["ist eine Managementfunktion.", "liefert die Vorgaben für die IT-Strategie.", "zielt darauf ab, die IT-Infrastruktur einer Organisation möglichst passgenau an deren Geschäftsmodell auszurichten."], a: [0, 2], fixed: true, e: "Die IT-Strategie gibt den Rahmen für EAM vor, nicht umgekehrt." },
    { ch: "begriffe", q: "LKF 1.3 · Sourcing-Strategien …", o: ["bestimmen, in welchem Maße externe Dienstleister in Aktivitäten der IT-Organisation einbezogen werden sollen.", "bestimmen, welche Arten von Systemen selbst erstellt und welche beschafft werden.", "haben keinen Einfluss darauf, wer Infrastrukturdienste erbringt."], a: [0, 1], fixed: true, e: "Sourcing legt auch fest, wer Infrastrukturdienste erbringt." },
    { ch: "begriffe", q: "LKF 1.4 · Die Ziele Compliance, Sicherheit und Risikomanagement …", o: ["sind nur in Ausnahmefällen für das IT-Management relevant.", "werden zum Teil durch Gesetze vorgegeben.", "enthalten Rahmenbedingungen, die auch von der IT-Abteilung sorgfältig umgesetzt werden müssen."], a: [1, 2], fixed: true, e: "z. B. BDSG, SOX, KonTraG, Basel II." },
    { ch: "begriffe", q: "LKF 1.5 · Welche Aussage zur Prozesskategorie „Unterstützung“ ist korrekt?", o: ["Die Evaluierung und Prüfung von Artefakten und Prozessen im EAM erfolgt immer durch externe Prüfer.", "Querschnittsaktivitäten werden in der Regel begleitend zu allen anderen Aktivitäten im EAM durchgeführt.", "Der Einsatz grafischer Modelle ist eine zentrale Kernaktivität im EAM."], a: [1], fixed: true, e: "Audits intern oder extern; Modellierung ist Unterstützung, keine Kernaktivität." },
    { ch: "portfolio", q: "LKF 2.1 · Das Anwendungshandbuch …", o: ["sollte als Minimalversion begonnen und erst später nach konkretem Bedarf um weitere Eigenschaften erweitert werden.", "sollte für jede Anwendung die wichtigsten Daten enthalten, diese müssen jedoch nicht immer aktuell sein.", "sollte für jede Anwendung möglichst alle verfügbaren Daten enthalten, damit bei Bedarf später alle Daten sofort verfügbar sind."], a: [0], fixed: true, e: "Klein anfangen und aktuell halten." },
    { ch: "portfolio", q: "LKF 2.2 · Die Portfolioanalyse …", o: ["erfolgt auf Basis des im Anwendungshandbuch dokumentierten Ist-Anwendungsportfolios.", "liefert Informationen für die Bebauungsplanung und bildet damit die Grundlage für das Anwendungshandbuch.", "bildet die Grundlage für Investitionsentscheidungen."], a: [0, 2], fixed: true, e: "Das Handbuch ist Grundlage der Analyse, nicht umgekehrt." },
    { ch: "portfolio", q: "LKF 2.3 · Die Bebauungsplanung einer IT-Anwendungslandschaft …", o: ["erfolgt unter anderem auf Basis des Anwendungshandbuchs.", "umfasst unter anderem die Aktivitäten zur Abstimmung und Planung der Umsetzungsmaßnahmen.", "sollte auch aktuelle fachliche Trends und Marktentwicklungen berücksichtigen."], a: [0, 1, 2], fixed: true, e: "Alle drei richtig." },
    { ch: "portfolio", q: "LKF 2.4 · Beim Portfoliomanagement nach Ward/Griffiths/Peppard …", o: ["werden Anwendungen in Felder einer Marktanteil-Wachstum-Matrix eingeteilt.", "werden Anwendungen mit hohen Wachstumsraten immer als „Star“ klassifiziert.", "werden Anwendungen mit hohem Marktanteil und niedrigen Wachstumsraten als „Cash Cow“ klassifiziert."], a: [0, 2], fixed: true, e: "Ein Star braucht hohes Wachstum und hohen Marktanteil. Signalwort „immer“." },
    { ch: "portfolio", q: "LKF 2.5 · Der Einsatz von Metriken und Dashboards bei der Portfolioanalyse …", o: ["ermöglicht eine grafische Darstellung verdichteter Kennzahlen zur Bewertung von Anwendungen.", "wird durch eine kontinuierliche Messung bestimmter Werte und definierte Grenzwerte unterstützt.", "ist nur bedingt zu empfehlen, da Messwerte bei der Verdichtung verfälscht werden können."], a: [0, 1], fixed: true, e: "Metriken und Dashboards sind eine empfohlene Technik." },
    { ch: "governance", q: "LKF 3.1 · Das IT-Komitee …", o: ["ist ein Steuerungsgremium, das unter anderem die IT-Investitionsplanung beschließt.", "setzt sich ausschließlich aus Vertretern von IT-Abteilungen zusammen.", "berichtet an den Gesamtvorstand bzw. dessen Vorsitzenden."], a: [0, 2], fixed: true, e: "Mitglieder kommen auch aus Fachbereichen und Zentralfunktionen." },
    { ch: "governance", q: "LKF 3.2 · Das IT-Architekturboard …", o: ["entscheidet über Änderungsmaßnahmen der IT-Unternehmensarchitektur.", "überwacht die Umsetzung der IT-Strategie und hat Vorschlagsrechte unter anderem zu Themen der IT-Strategie.", "wird immer vom Chefarchitekten geleitet."], a: [0, 1], fixed: true, e: "Vorsitz IT-Leiter oder Chefarchitekt. Signalwort „immer“." },
    { ch: "governance", q: "LKF 3.3 · Die erfolgreiche Umsetzung von Richtlinien …", o: ["hängt häufig maßgeblich von einer breiten Akzeptanz der Richtlinie ab.", "wird durch eine formelle Verabschiedung durch ein Leitungsgremium unterstützt, da es somit eine offizielle Legitimierung für deren Durchsetzung gibt.", "umfasst auch das periodische Überprüfen und gegebenenfalls ein Anpassen bereits verabschiedeter Richtlinien."], a: [0, 1, 2], fixed: true, e: "Alle drei richtig: Akzeptanz, Legitimation, Pflege." },
    { ch: "governance", q: "LKF 3.4 · Insbesondere Abhängigkeiten zu anderen Systemen …", o: ["können sich im Projektverlauf ändern, insbesondere wenn durch andere Projekte technische Schnittstellen verändert werden.", "stellen kein übermäßig hohes Risiko dar.", "gelten als Risikofaktoren und werden von der Architekturgruppe kontinuierlich thematisiert."], a: [0, 2], fixed: true, e: "Abhängigkeiten sind Risikofaktoren." },
    { ch: "governance", q: "LKF 3.5 · Ziel eines Architektur-Jour-fixe ist …", o: ["die Gewährleistung einer kontinuierlichen Begleitung und des Austausches zwischen den Projektarchitekturen und dem IT-Architekturboard.", "die Besprechung von Ergebnissen und von Verbesserungsvorschlägen.", "unter anderem auch ein allgemeiner Austausch über die Managementunterstützung gegenüber dem Projekt."], a: [1, 2], fixed: true, e: "Der Jour fixe findet zwischen Unternehmensarchitekt (Architekturgruppe) und Projektarchitekt statt, nicht mit dem Architekturboard." },
    { ch: "modellierung", q: "LKF 4.1 · Modelle im IT-Architekturmanagement …", o: ["dienen zwar der Veranschaulichung, jedoch nicht der Kommunikationsunterstützung.", "sind die wichtigsten Artefakte, deshalb ist die Erstellung von Modellen die zentrale Aktivität im IT-Architekturmanagement.", "sollten erst erstellt werden, wenn klar ist, welcher Zweck mit ihnen erfüllt wird."], a: [2], fixed: true, e: "Modellierung ist unterstützend; Modelle dienen auch der Kommunikation." },
    { ch: "modellierung", q: "LKF 4.2 · Die Prozesslandkarte …", o: ["stellt dar, welche Geschäftsprozesse durch welche Anwendungen unterstützt werden.", "stellt Prozesse mit dem internationalen Standardsymbol für Prozess dar.", "ist eine Darstellung auf einer sehr hohen Abstraktionsebene."], a: [2], fixed: true, e: "Anwendungen zeigt die Prozessunterstützungskarte; ein Standardsymbol gibt es nicht." },
    { ch: "modellierung", q: "LKF 4.3 · Prozessunterstützungskarten …", o: ["ermöglichen die Darstellung von Teilprozessen zu Prozessen.", "ermöglichen die Darstellung von Systemunterstützung zu Prozessen auf der Ebene verschiedener Organisationseinheiten.", "unterstützen die Darstellung der Heterogenität einer IT-Anwendungslandschaft."], a: [0, 1, 2], fixed: true, e: "Alle drei richtig." },
    { ch: "modellierung", q: "LKF 4.4 · Clusterkarten …", o: ["können als Intervallkarte eingesetzt werden, um die Dauer von Änderungsprojekten aufzuzeigen.", "unterstützen die Darstellung der Zugehörigkeit von Anwendungen zu logischen Einheiten, bspw. Standorte oder Abteilungen.", "haben als Grundlage der Clusterung immer den Unternehmensstandort."], a: [1], fixed: true, e: "Dauer zeigt die Intervallkarte; Clusterkriterium ist frei wählbar." },
    { ch: "modellierung", q: "LKF 4.5 · Die Standardkonformitätsübersicht …", o: ["ist eine andere Bezeichnung für Blueprint-Grafik, erfüllt jedoch den gleichen Zweck.", "ist, wie die Blueprint-Grafik, eine Clusterkarte mit eingefärbten Elementen.", "dient der Veranschaulichung von Entscheidungen des IT-Architekturmanagements."], a: [1, 2], fixed: true, e: "Sie ist eine eigene Darstellung, nicht nur ein anderer Name. Für Lektion 4 gibt es keine Musterlösung im Ordner; b und c sind laut Skript beide zutreffend." },
    { ch: "togaf", q: "LKF 5.1 · Frameworks im IT-Architekturmanagement …", o: ["dienen als konkrete Vorgabe und sollten möglichst vollständig umgesetzt werden.", "dokumentieren Best Practices zum Vorgehen bei der Einführung, Gestaltung und Überwachung von IT-Architekturen.", "dienen in der Regel als Vorlage, die zur Gestaltung unternehmensspezifischer Vorgehensweisen genutzt werden kann."], a: [1, 2], fixed: true, e: "Frameworks sind Vorlagen, keine vollständig umzusetzenden Vorgaben." },
    { ch: "togaf", q: "LKF 5.2 · Frameworks im IT-Architekturmanagement …", o: ["enthalten neben Vorgehensmodellen auch Strukturierungshilfen, mit denen die Unterteilung der IT-Unternehmensarchitektur in handhabbare Einheiten unterstützt wird.", "sind in der Regel Universalframeworks, mit denen sich eine große Bandbreite von Fachdomänen abdecken lässt.", "enthalten immer alle Aktivitäten oder Sichten, die beim tatsächlichen Einsatz in einem Unternehmen benötigt werden."], a: [0], fixed: true, e: "Frameworks sind meist domänenspezifisch und nie vollständig." },
    { ch: "togaf", q: "LKF 5.3 · Welche Aussagen zu Frameworks sind richtig?", o: ["Es gibt weltweit nur 7 relevante Architekturframeworks.", "Die Menge der Architekturframeworks lässt sich in Kategorien wie Militär-Frameworks oder Management-Frameworks unterteilen.", "Frameworks von Regierungen und speziellen Behörden stellen Vorschriften dar, die nur in diesem speziellen Kontext eingesetzt werden."], a: [1, 2], fixed: true, e: "Laut Musterlösung b und c. Falsch ist a: es gibt deutlich mehr als 7 Frameworks." },
    { ch: "togaf", q: "LKF 5.4 · Die in TOGAF definierten Architekturebenen …", o: ["sind Facharchitektur, Geschäftsarchitektur, Datenarchitektur und Anwendungsarchitektur.", "Geschäftsarchitektur und Infrastrukturarchitektur sind die wichtigsten Ebenen, alle anderen können nachgelagert betrachtet werden.", "sind als aufeinander aufbauende Ebenen organisiert, wobei beispielsweise die Datenarchitektur Anforderungen an die Infrastrukturarchitektur stellt."], a: [2], fixed: true, e: "Geschäft → Daten/Anwendungen → Technologie, aufeinander aufbauend." },
    { ch: "togaf", q: "LKF 5.5 · Die Entwicklung des Architekturzielbildes …", o: ["erfolgt in TOGAF ADM in den Phasen B, C und D.", "erfolgt separat für jede Architekturebene, beginnend mit der Geschäftsarchitektur.", "wird durch ein in TOGAF beschriebenes Vorgehen zum Architekturentwurf unterstützt, das für jede Architekturebene durchgeführt wird."], a: [0, 1, 2], fixed: true, e: "Alle drei richtig." },
    { ch: "referenz", q: "LKF 6.1 · Referenzmodelle im Architekturmanagement …", o: ["sind immer Teil eines Architekturframeworks.", "können genutzt werden, um Architekturen zu gestalten und zu bewerten.", "eignen sich als Vorlage zur Beschreibung technischer, jedoch nicht fachlicher Architekturen."], a: [1], fixed: true, e: "Signalwörter „immer“ und „jedoch nicht“." },
    { ch: "referenz", q: "LKF 6.2 · Das Technical Reference Model aus TOGAF …", o: ["ist ein Referenzmodell zur Beschreibung von Anwendungsplattformen und besteht aus vier Hauptelementen.", "enthält das Element Anwendungsplattform, das anwendungsübergreifende Dienste umfasst, die konkrete Softwareanwendungen benötigen.", "enthält das Element Kommunikationsinfrastruktur zur physikalischen und logischen Vernetzung von Systemen."], a: [1, 2], fixed: true, e: "Die Elementzahl „vier“ stimmt nicht." },
    { ch: "referenz", q: "LKF 6.3 · Der EAM Pattern Catalog …", o: ["enthält Referenzmodelle für Prozesse oder Architekturen auf verschiedenen Ebenen.", "enthält konkrete Maßnahmen und Aktivitäten zur konkreten Gestaltung von IT-Architekturmanagement.", "ist ein Erweiterungselement von TOGAF."], a: [1], fixed: true, e: "Er stammt von der TU München und ist keine TOGAF-Erweiterung." },
    { ch: "referenz", q: "LKF 6.4 · Der Begriff Management Concerns …", o: ["bezeichnet eine Menge von EAM-Mustern zur Ermittlung der Standardkonformität.", "bezeichnet eine Menge von Zielen, Problemen oder Herausforderungen beim Management von IT-Unternehmensarchitekturen.", "bezeichnet einen Führungsstil aus dem IT-Management."], a: [1], fixed: true, e: "C-Patterns = Concerns." },
    { ch: "referenz", q: "LKF 6.5 · Mit Hilfe von Management Viewpoints aus dem EAM Pattern Catalog …", o: ["können konkrete Vorgehensweisen gezielt unterstützt werden.", "wird die Kommunikation mit den Stakeholdern unterstützt.", "sind eine Kategorie von Mustertypen gemeint, die untereinander Abhängigkeiten haben können."], a: [0, 1], fixed: true, e: "Musterlösung: a und b." },
    { ch: "begriffe", q: "Woraus wird die IT-Strategie abgeleitet?", o: ["Aus dem EAM", "Aus der Geschäftsstrategie", "Aus dem Bebauungsplan", "Aus TOGAF"], a: 1, e: "Geschäftsstrategie → IT-Strategie → Rahmen für EAM." },
    { ch: "begriffe", q: "Welche Architekturebene betrachtet die Gesamtheit aller Anwendungen und Infrastruktur eines Unternehmens?", o: ["Softwarearchitektur", "Facharchitektur", "IT-Unternehmensarchitektur", "Systemarchitektur"], a: 2, e: "Softwarearchitektur betrachtet ein einzelnes System." },
    { ch: "begriffe", q: "Wer ist mit „Kunden“ beim EAM-Ziel Kundenzufriedenheit gemeint?", o: ["Endkunden des Unternehmens", "Die Fachbereiche als Kunden der IT", "Lieferanten", "Aktionäre"], a: 1, e: "Die IT dient den Fachbereichen." },
    { ch: "begriffe", q: "Zu welcher Prozesskategorie gehört das Portfoliomanagement?", o: ["Organisation & Richtlinien", "Planung", "Umsetzung", "Unterstützung"], a: 1, e: "Planung: IT-Strategie, Capabilities, Portfoliomanagement." },
    { ch: "portfolio", q: "Welche Anwendungen sind typische Kandidaten für Zukauf oder Auslagerung?", o: ["High Potential", "Strategische", "Kernprozess-Anwendungen", "Anwendungen für Unterstützungsprozesse"], a: 3, e: "Minimaler Aufwand, nicht wertschöpfend." },
    { ch: "portfolio", q: "Welche Anwendungen gelten als „Arbeitstiere“ mit aktivem Kostenmanagement?", o: ["High Potential", "Strategische", "Kernprozess-Anwendungen", "Unterstützungsprozesse"], a: 2, e: "Rückgrat der Wertschöpfung." },
    { ch: "portfolio", q: "Was ist das Ergebnis der Bebauungsplanung?", o: ["Das Anwendungshandbuch", "Der IT-Bebauungsplan (SOLL und Maßnahmen)", "Die IT-Strategie", "Ein Dashboard"], a: 1, e: "Strategische IT-Planung legt den SOLL-Zustand fest." },
    { ch: "portfolio", q: "Was ist der ideale Verlauf eines Produkts in der BCG-Matrix?", o: ["Star → Question Mark → Poor Dog", "Question Mark → Star → Cash Cow", "Cash Cow → Star → Question Mark", "Poor Dog → Cash Cow"], a: 1, e: "Risiko: Abrutschen zum Poor Dog." },
    { ch: "governance", q: "Wer entscheidet in der Regel über technische Standards und Richtlinien?", o: ["IT-Komitee", "Architekturboard", "Architekturgruppe", "Linieneinheiten"], a: 1, e: "Die Architekturgruppe erarbeitet die Vorschläge." },
    { ch: "governance", q: "Welche Organisationsform hat die Architekturgruppe?", o: ["Linienstelle mit Weisungsbefugnis", "Stabsstelle (beratend, ohne Weisungen)", "Lenkungsausschuss", "Externe Beratung"], a: 1, e: "Ein Stab berät, vergibt aber keine Arbeitsanweisungen." },
    { ch: "governance", q: "Welche Reihenfolge der Governance-Ebenen ist richtig (von oben)?", o: ["IT → Corporate → Architektur → Technology", "Corporate → Technology → IT → Architektur", "Architektur → IT → Technology → Corporate", "Corporate → IT → Technology → Architektur"], a: 1, e: "Jede Ebene konkretisiert die darüberliegende." },
    { ch: "governance", q: "Wie sollten Richtlinien formuliert sein?", o: ["Detailliert das WIE vorschreiben", "Nutzer- und ergebnisorientiert: das WAS vorgeben", "Möglichst technisch und vollständig", "Ohne Stakeholder-Input, um schnell zu sein"], a: 1, e: "Ergebnisorientiert, mit Input der Betroffenen." },
    { ch: "governance", q: "Was ist das wichtigste Ziel des Architektur-Kick-offs?", o: ["Das Budget festlegen", "Kooperationsbereitschaft zwischen Unternehmens- und Projektarchitekt herstellen", "Das Projekt abnehmen", "Den Bebauungsplan ändern"], a: 1, e: "Der Unternehmensarchitekt soll beratend, nicht als „Wachhund“ auftreten." },
    { ch: "modellierung", q: "Was ist das Zachman-Framework?", o: ["Eine Vorgehensmethode mit Phasen A–H", "Eine Ontologie / ein Klassifikationsschema, keine Methode", "Ein Referenzmodell für Kommunikationsinfrastruktur", "Ein Musterkatalog"], a: 1, e: "Phasen A–H gehören zum TOGAF ADM." },
    { ch: "modellierung", q: "Welche Zachman-Spalte beantwortet die Frage „Why“?", o: ["Data", "Network", "Time", "Motivation"], a: 3, e: "What = Data, How = Function, Where = Network, Who = People, When = Time, Why = Motivation." },
    { ch: "modellierung", q: "Welche Darstellung zeigt die Dauer von Änderungsprojekten?", o: ["Clusterkarte", "Intervallkarte", "Prozesslandkarte", "Blueprint-Grafik"], a: 1, e: "Zeitachse mit Intervallen." },
    { ch: "modellierung", q: "Welche Darstellung zeigt erlaubte Technologien in Grün, Gelb und Rot?", o: ["Blueprint-Grafik", "Informationsflussgrafik", "Prozessunterstützungskarte", "Geschäftsobjektmodell"], a: 0, e: "Grün Standard, gelb Ausnahme/auslaufend, rot nicht erlaubt." },
    { ch: "togaf", q: "Auf welchem Vorgänger basiert TOGAF?", o: ["Zachman", "TAFIM", "DoDAF", "ARIS"], a: 1, e: "TAFIM des US-Verteidigungsministeriums." },
    { ch: "togaf", q: "Was steht im Zentrum des TOGAF ADM?", o: ["Architecture Vision", "Requirements Management", "Migration Planning", "Preliminary"], a: 1, e: "Requirements Management ist mit allen Phasen verbunden." },
    { ch: "togaf", q: "Welche ADM-Phase behandelt Daten- und Anwendungsarchitektur?", o: ["B", "C", "D", "E"], a: 1, e: "B Business, C Informationssysteme, D Technologie." },
    { ch: "togaf", q: "Zu welcher Framework-Kategorie gehört DoDAF?", o: ["Management", "Militär", "Fertigung", "Interoperabilität"], a: 1, e: "Department of Defense Architecture Framework; NAF ebenfalls Militär." },
    { ch: "togaf", q: "Was beantworten Vorgehensmodelle in Frameworks?", o: ["WAS wird betrachtet?", "WIE wird Architekturmanagement betrieben?", "WER entscheidet?", "WANN wird migriert?"], a: 1, e: "Strukturierungshilfen beantworten das WAS." },
    { ch: "referenz", q: "Welches Element des TOGAF TRM umfasst anwendungsübergreifende Dienste?", o: ["Application Software", "Application Platform", "Communications Infrastructure", "Business Applications"], a: 1, e: "Die Anwendungsplattform liefert Dienste für konkrete Anwendungen." },
    { ch: "referenz", q: "Was beschreiben I-Patterns im EAM Pattern Catalog?", o: ["Ziele und Probleme", "Methoden", "Darstellungsformen", "Informationsmodelle"], a: 3, e: "C = Concerns, M = Methoden, V = Viewpoints, I = Informationsmodelle." },
    { ch: "probeklausur", q: "Probeklausur · Welche Architekturebene wird in TOGAF nach der Datenarchitektur definiert?", o: ["Infrastrukturarchitektur", "Geschäftsarchitektur", "Anwendungsarchitektur", "Informationsarchitektur"], a: 2, e: "Reihenfolge: Geschäft → Daten → Anwendungen → Technologie/Infrastruktur. Daten und Anwendungen bilden zusammen die Informationssystemarchitektur (Phase C). (Selbst erstellte Lösung, keine offizielle Musterlösung.)" },
    { ch: "probeklausur", q: "Probeklausur · In welcher Aktivität der Architektur-Governance während der Projektbegleitung findet das Identifizieren möglicher Korrekturen und Verbesserungsvorschläge statt?", o: ["Architektur-Jour-fixe", "Architektur-Kick-off und Jour fixe", "Architektur-Kick-off", "Architektur-Retrospektive"], a: 0, e: "Der Jour fixe läuft regelmäßig begleitend: neue Risiken, Korrekturen und Verbesserungsvorschläge. Kick-off = Projektstart, Retrospektive = Lessons Learned am Ende. (Selbst erstellte Lösung, keine offizielle Musterlösung.)" },
    { ch: "probeklausur", q: "Probeklausur · Welche Vorschlags- und Entscheidungsrechte hat das IT-Komitee bzgl. der IT-Strategie?", o: ["keine", "schlägt vor", "entscheidet und schlägt vor", "entscheidet"], a: 3, e: "Das IT-Komitee beschließt die IT-Strategie. Vorschläge kommen vom Architekturboard und der Architekturgruppe. (Selbst erstellte Lösung, keine offizielle Musterlösung.)" },
    { ch: "probeklausur", q: "Probeklausur · Welches Modell eignet sich zur Veranschaulichung, welche Geschäftsprozesse durch welche Anwendungen unterstützt werden?", o: ["Clusterkarte", "Standardkonformitätsübersicht", "Prozessunterstützungskarte", "Informationsflussgrafik"], a: 2, e: "Prozesse × Organisationseinheiten, in den Zellen die unterstützenden Anwendungen. (Selbst erstellte Lösung, keine offizielle Musterlösung.)" },
    { ch: "probeklausur", q: "Probeklausur · Welches Element des TOGAF TRM enthält Operating System Services?", o: ["Application Platform", "Software Application", "Application Platform Interface", "Communications Infrastructure"], a: 0, e: "Die Application Platform bündelt anwendungsübergreifende Dienste wie Operating System, Data Management, Network und Security Services. (Selbst erstellte Lösung, keine offizielle Musterlösung.)" }
  ]
};

const COURSES = [BRS, ITPM, ITAM];
/* @@INHALT-ENDE@@ */

/* =====================================================================
   ZUFALLSAUFGABEN · Earned Value
   Quiz-Einträge und Karten mit gen(rng) statt festen Werten: Die Zahlen werden bei
   jedem Durchgang neu erzeugt, die richtige Antwort wird daraus berechnet.
   rng ist ein Zufallsgenerator mit Startwert, damit eine unterbrochene Runde mit
   denselben Zahlen fortgesetzt wird.
   ===================================================================== */

function evRandInt(r, a, b) { return a + Math.floor(r() * (b - a + 1)); }
function evRound(n, step) { return Math.round(n / step) * step; }
function evEur(n) {
  const v = Math.round(n);
  return (v < 0 ? "−" : "") + Math.abs(v).toLocaleString("de-DE") + " €";
}
function evVar(n) { return (Math.round(n) > 0 ? "+" : "") + evEur(n); } // Abweichung mit Vorzeichen
function evNum(x, d) { return (x < 0 ? "−" : "") + Math.abs(x).toFixed(d === undefined ? 2 : d).replace(".", ","); }
function evIdx(x) { return evNum(Math.round(x * 100) / 100, 2); }
function evPlain(n) { return Math.round(n).toLocaleString("de-DE"); }

// Plausibles Projekt: BAC 120.000–2 Mio. €, Plan-Fortschritt 30–80 %,
// Leistung 70–115 % des Plans, Kosten 80–125 % des Erarbeiteten.
function evScenario(r) {
  for (let t = 0; t < 200; t++) {
    const BAC = evRandInt(r, 12, 200) * 10000;
    const planPct = evRandInt(r, 6, 16) * 5;
    const PV = evRound(BAC * planPct / 100, 1000);
    const EV = evRound(PV * (0.7 + r() * 0.45), 1000);
    const AC = evRound(EV * (0.8 + r() * 0.45), 1000);
    const cpi = EV / AC, spi = EV / PV;
    if (EV <= 0 || EV >= BAC || EV === PV || AC === EV || AC === PV) continue;
    if (Math.abs(cpi - 1) < 0.02 || Math.abs(spi - 1) < 0.02 || Math.abs(cpi - spi) < 0.02) continue;
    return { BAC, PV, EV, AC, cpi, spi, cv: EV - AC, sv: EV - PV, eac: BAC * AC / EV };
  }
  return { BAC: 600000, PV: 300000, EV: 270000, AC: 330000, cpi: 270 / 330, spi: 0.9, cv: -60000, sv: -30000, eac: 600000 * 330 / 270 };
}
function evGiven(s) {
  return `BAC = ${evEur(s.BAC)}, PV = ${evEur(s.PV)}, EV = ${evEur(s.EV)}, AC = ${evEur(s.AC)}`;
}
function evCostText(cpi) { return cpi < 1 ? "zu teuer (CPI unter 1)" : "günstiger als geplant (CPI über 1)"; }
function evTimeText(spi) { return spi < 1 ? "hinter dem Plan (SPI unter 1)" : "vor dem Plan (SPI über 1)"; }
function evInterp(s) { return `Das Projekt ist ${evCostText(s.cpi)} und ${evTimeText(s.spi)}.`; }

// Richtige Antwort an Position 0, dann die ersten drei verschiedenen Ablenker.
// Die Engine mischt die Reihenfolge ohnehin.
function evOptions(correct, wrongs) {
  const o = [correct];
  wrongs.forEach(w => { if (o.length < 4 && !o.includes(w)) o.push(w); });
  return o;
}

function evGenCPI(r) {
  const s = evScenario(r);
  return {
    q: `Projektstand am Stichtag: ${evGiven(s)}. Wie hoch ist der CPI?`,
    o: evOptions(evIdx(s.cpi), [evIdx(s.spi), evIdx(s.AC / s.EV), evIdx(s.PV / s.EV), evIdx(s.AC / s.PV), evIdx(s.cpi + 0.1), evIdx(s.cpi - 0.1), evIdx(s.cpi + 0.2)]),
    a: 0,
    e: `CPI = EV / AC = ${evPlain(s.EV)} / ${evPlain(s.AC)} = <strong>${evIdx(s.cpi)}</strong>. ${s.cpi < 1 ? "Unter 1: pro Euro Kosten wurde weniger als ein Euro Wert erarbeitet." : "Über 1: pro Euro Kosten wurde mehr als ein Euro Wert erarbeitet."} ${evIdx(s.spi)} wäre der SPI (EV / PV).`
  };
}
function evGenSPI(r) {
  const s = evScenario(r);
  return {
    q: `Projektstand am Stichtag: ${evGiven(s)}. Wie hoch ist der SPI?`,
    o: evOptions(evIdx(s.spi), [evIdx(s.cpi), evIdx(s.PV / s.EV), evIdx(s.AC / s.EV), evIdx(s.PV / s.AC), evIdx(s.spi + 0.1), evIdx(s.spi - 0.1), evIdx(s.spi + 0.2)]),
    a: 0,
    e: `SPI = EV / PV = ${evPlain(s.EV)} / ${evPlain(s.PV)} = <strong>${evIdx(s.spi)}</strong>. Das Projekt ist ${evTimeText(s.spi)}. ${evIdx(s.cpi)} wäre der CPI (EV / AC).`
  };
}
function evGenCV(r) {
  const s = evScenario(r);
  return {
    q: `Projektstand am Stichtag: ${evGiven(s)}. Wie hoch ist die Kostenabweichung CV?`,
    o: evOptions(evVar(s.cv), [evVar(-s.cv), evVar(s.sv), evVar(-s.sv), evVar(s.PV - s.AC), evVar(s.cv - 10000), evVar(s.cv + 10000)]),
    a: 0,
    e: `CV = EV − AC = ${evPlain(s.EV)} − ${evPlain(s.AC)} = <strong>${evVar(s.cv)}</strong>. ${s.cv < 0 ? "Negativ: teurer als geplant." : "Positiv: günstiger als geplant."} ${evVar(s.sv)} wäre die SV (EV − PV).`
  };
}
function evGenSV(r) {
  const s = evScenario(r);
  return {
    q: `Projektstand am Stichtag: ${evGiven(s)}. Wie hoch ist die Terminabweichung SV?`,
    o: evOptions(evVar(s.sv), [evVar(-s.sv), evVar(s.cv), evVar(-s.cv), evVar(s.PV - s.AC), evVar(s.sv - 10000), evVar(s.sv + 10000)]),
    a: 0,
    e: `SV = EV − PV = ${evPlain(s.EV)} − ${evPlain(s.PV)} = <strong>${evVar(s.sv)}</strong>. ${s.sv < 0 ? "Negativ: hinter dem Plan." : "Positiv: vor dem Plan."} ${evVar(s.cv)} wäre die CV (EV − AC).`
  };
}
function evGenEAC(r) {
  const s = evScenario(r);
  const ca = x => (Math.abs(x - Math.round(x)) > 1e-6 ? "ca. " : "") + evEur(x);
  const rounded = s.BAC / (Math.round(s.cpi * 100) / 100);
  return {
    q: `Projektstand am Stichtag: ${evGiven(s)}. Wie hoch ist der EAC (BAC / CPI)?`,
    o: evOptions(ca(s.eac), [ca(s.BAC * s.cpi), ca(s.BAC / s.spi), ca(s.BAC * s.spi), ca(s.BAC * s.PV / s.AC), ca(s.eac * 1.1), ca(s.eac * 0.9)]),
    a: 0,
    e: `EAC = BAC / CPI = ${evPlain(s.BAC)} / (${evPlain(s.EV)} / ${evPlain(s.AC)}) = ${evPlain(s.BAC)} / ${evNum(s.cpi, 4)}… ≈ <strong>${evEur(s.eac)}</strong>. ${s.eac > s.BAC ? "Bei gleicher Effizienz wird das Budget um ca. " + evEur(s.eac - s.BAC) + " überschritten." : "Bei gleicher Effizienz bleibt das Projekt ca. " + evEur(s.BAC - s.eac) + " unter Budget."}${Math.abs(rounded - s.eac) >= 1 ? ` Mit dem gerundeten CPI ${evIdx(s.cpi)} kommst du auf ca. ${evEur(rounded)}; kleine Rundungsabweichungen werden in der Klausur akzeptiert.` : ""}`
  };
}
function evGenCombo(r) {
  const s = evScenario(r);
  return {
    q: `PV = ${evEur(s.PV)}, EV = ${evEur(s.EV)}, AC = ${evEur(s.AC)}. Welche Aussage stimmt?`,
    o: evOptions(`SV = ${evVar(s.sv)}, CPI ≈ ${evIdx(s.cpi)}`, [
      `SV = ${evVar(s.cv)}, CPI ≈ ${evIdx(s.spi)}`,
      `CV = ${evVar(s.sv)}, SPI ≈ ${evIdx(s.cpi)}`,
      `SV = ${evVar(-s.sv)}, CPI ≈ ${evIdx(s.AC / s.EV)}`,
      `CV = ${evVar(-s.cv)}, SPI ≈ ${evIdx(s.PV / s.EV)}`,
      `SV = ${evVar(s.sv)}, CPI ≈ ${evIdx(s.cpi + 0.1)}`
    ]),
    a: 0,
    e: `SV = ${evPlain(s.EV)} − ${evPlain(s.PV)} = ${evVar(s.sv)}, CV = ${evPlain(s.EV)} − ${evPlain(s.AC)} = ${evVar(s.cv)}, SPI = ${evIdx(s.spi)}, CPI = ${evIdx(s.cpi)}.`
  };
}
function evGenEACSimple(r) {
  const BAC = evRandInt(r, 4, 60) * 50000;
  let cpi;
  do { cpi = evRandInt(r, 14, 25) * 0.05; } while (Math.abs(cpi - 1) < 0.01);
  cpi = Math.round(cpi * 100) / 100;
  const ca = x => (Math.abs(x - Math.round(x)) > 1e-6 ? "ca. " : "") + evEur(x);
  const eac = BAC / cpi;
  return {
    q: `BAC = ${evEur(BAC)}, CPI = ${evIdx(cpi)}. Wie hoch ist der EAC?`,
    o: evOptions(ca(eac), [ca(BAC * cpi), ca(BAC * (2 - cpi)), ca(BAC)]),
    a: 0,
    e: `EAC = BAC / CPI = ${evPlain(BAC)} / ${evIdx(cpi)} ≈ <strong>${evEur(eac)}</strong>. ${cpi < 1 ? "CPI unter 1: die Prognose liegt über dem Budget." : "CPI über 1: die Prognose liegt unter dem Budget."} Nicht multiplizieren: BAC · CPI wäre ${evEur(BAC * cpi)}.`
  };
}
function evGenInterp(r) {
  const s = evScenario(r);
  const opts = ["Zu teuer und hinter dem Plan", "Günstiger als geplant, aber hinter dem Plan", "Zu teuer, aber vor dem Plan", "Günstiger als geplant und vor dem Plan"];
  const k = (s.cpi < 1 ? 0 : 1) + (s.spi < 1 ? 0 : 2);
  return {
    q: `PV = ${evEur(s.PV)}, EV = ${evEur(s.EV)}, AC = ${evEur(s.AC)}. Wie steht das Projekt?`,
    o: [opts[k]].concat(opts.filter((_, j) => j !== k)),
    a: 0,
    e: `CPI = ${evPlain(s.EV)} / ${evPlain(s.AC)} = ${evIdx(s.cpi)}, SPI = ${evPlain(s.EV)} / ${evPlain(s.PV)} = ${evIdx(s.spi)}. ${evInterp(s)}`
  };
}
function evGenPercent(r) {
  let BAC, p, d, AC, EV, PV;
  do {
    BAC = evRandInt(r, 12, 200) * 10000;
    p = evRandInt(r, 6, 16) * 5;
    d = evRandInt(r, -4, 3) * 5;
    EV = BAC * (p + d) / 100;
    PV = BAC * p / 100;
    AC = evRound(EV * (0.8 + r() * 0.45), 1000);
  } while (d === 0 || AC === EV || AC === PV || p + d <= 0);
  const act = p + d, cpi = EV / AC;
  const o = evOptions(`EV = ${evEur(EV)}, CPI ≈ ${evIdx(cpi)}`, [
    `EV = ${evEur(PV)}, CPI ≈ ${evIdx(PV / AC)}`,
    `EV = ${evEur(EV)}, CPI ≈ ${evIdx(AC / EV)}`,
    `EV = ${evEur(PV)}, CPI ≈ ${evIdx(EV / PV)}`,
    `EV = ${evEur(AC)}, CPI ≈ ${evIdx(AC / PV)}`,
    `EV = ${evEur(EV)}, CPI ≈ ${evIdx(cpi + 0.1)}`
  ]);
  return {
    q: `Gesamtbudget BAC = ${evEur(BAC)}. Laut Plan sollten zum Stichtag ${p} % der Arbeit erledigt sein, tatsächlich sind es ${act} %. Bisher sind Kosten von ${evEur(AC)} angefallen. Wie hoch sind EV und CPI?`,
    o, a: 0,
    e: `EV = BAC · tatsächlicher Fertigstellungsgrad = ${evPlain(BAC)} · ${act} % = <strong>${evEur(EV)}</strong> (PV wäre ${p} % = ${evEur(PV)}). CPI = EV / AC = ${evPlain(EV)} / ${evPlain(AC)} = <strong>${evIdx(cpi)}</strong>, das Projekt ist ${evCostText(cpi)}.`
  };
}
function evGenCard(r) {
  const s = evScenario(r);
  return {
    q: `Rechne: ${evGiven(s)}. CV, SV, CPI, SPI, EAC?`,
    a: `CV = ${evPlain(s.EV)} − ${evPlain(s.AC)} = ${evVar(s.cv)}<br>SV = ${evPlain(s.EV)} − ${evPlain(s.PV)} = ${evVar(s.sv)}<br>CPI = ${evPlain(s.EV)} / ${evPlain(s.AC)} = ${evIdx(s.cpi)}<br>SPI = ${evPlain(s.EV)} / ${evPlain(s.PV)} = ${evIdx(s.spi)}<br>EAC = ${evPlain(s.BAC)} / ${evNum(s.cpi, 4)}… ≈ ${evEur(s.eac)}<br>${evInterp(s)}`
  };
}

/* Zufallsgenerator mit Startwert (mulberry32) */
function seededRng(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function newSeed() { return Math.floor(Math.random() * 2147483647); }
// Eintrag mit gen(): konkrete Frage/Karte für einen Startwert erzeugen
function instantiate(raw, seed) {
  if (!raw.gen) return raw;
  return Object.assign({ ch: raw.ch }, raw.gen(seededRng(seed)));
}

/* =====================================================================
   SPEICHER
   ===================================================================== */

const STORE_KEY = "ls-progress-v1";

const store = {
  // read: gelesene Kapitel · cards: Leitner-Fach und Fälligkeit · quiz: Antworten je Frage
  // wrong: Fehlerliste · exams: Prüfungstermine · sessions: Quiz- und Prüfungsverlauf
  // last: zuletzt gelesenes Kapitel · active: laufende Quiz-/Prüfungsrunde (zum Fortsetzen)
  data: { read: {}, cards: {}, quiz: {}, wrong: {}, exams: {}, sessions: [], last: null, active: null, savedAt: 0 },
  ok: true,
  load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) this.data = Object.assign(this.data, JSON.parse(raw));
      localStorage.setItem(STORE_KEY + "-test", "1");
      localStorage.removeItem(STORE_KEY + "-test");
    } catch (e) { this.ok = false; /* privates Fenster, gesperrte Website-Daten o. Ä. */ }
  },
  save() {
    this.data.savedAt = Date.now();
    try { localStorage.setItem(STORE_KEY, JSON.stringify(this.data)); this.ok = true; }
    catch (e) { this.ok = false; }
    if (typeof updateStorageNote === "function") updateStorageNote();
  }
};
store.load();

/* =====================================================================
   HILFSFUNKTIONEN
   ===================================================================== */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const app = $("#app");

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function stripHtml(html) {
  const d = document.createElement("div");
  d.innerHTML = html;
  return d.textContent || "";
}
function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function pct(n, d) { return d ? Math.round((n / d) * 100) : 0; }
function course(id) { return COURSES.find(c => c.id === id); }
function cardKey(cid, i) { return cid + ":" + i; }
function quizKey(cid, i) { return cid + ":" + i; }
function today() { const d = new Date(); d.setHours(0, 0, 0, 0); return d; }
function dayNum(d) { return Math.floor(d.getTime() / 86400000); }
function fmtDate(iso) {
  if (!iso) return "";
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("de-DE", { weekday: "short", day: "2-digit", month: "2-digit" });
}
function examDate(c) { return store.data.exams[c.id] || c.exam || ""; }
function daysUntil(iso) {
  if (!iso) return null;
  return dayNum(new Date(iso + "T00:00:00")) - dayNum(today());
}
function pad2(n) { return String(n).padStart(2, "0"); }

/* Notenschätzung (deutsche Skala, Orientierung) */
function grade(p) {
  const steps = [[95, "1,0"], [90, "1,3"], [85, "1,7"], [80, "2,0"], [75, "2,3"], [70, "2,7"], [65, "3,0"], [60, "3,3"], [55, "3,7"], [50, "4,0"]];
  for (const [min, g] of steps) if (p >= min) return g;
  return "5,0";
}

/* =====================================================================
   FORTSCHRITT
   ===================================================================== */

const BOX_DAYS = [0, 1, 2, 4, 7]; // Leitner-Fächer 1–5: Wiederholungsabstand in Tagen

function cardState(cid, i) {
  return store.data.cards[cardKey(cid, i)] || { box: 0, due: 0 };
}
function isDue(st) { return !st.due || st.due <= dayNum(today()); }

function courseStats(c) {
  const chapters = c.chapters.length;
  const read = c.chapters.filter(ch => store.data.read[c.id + ":" + ch.id]).length;
  let mastered = 0, due = 0, seen = 0;
  c.cards.forEach((_, i) => {
    const st = cardState(c.id, i);
    if (st.box >= 4) mastered++;
    if (st.box > 0) seen++;
    if (isDue(st)) due++;
  });
  let qRight = 0, qSeen = 0;
  c.quiz.forEach((_, i) => {
    const r = store.data.quiz[quizKey(c.id, i)];
    if (r) { qSeen++; if (r.last) qRight++; }
  });
  const wrong = c.quiz.filter((_, i) => store.data.wrong[quizKey(c.id, i)]).length;
  // Gesamtfortschritt: 30 % Lesen, 35 % Karten sicher, 35 % Quiz richtig
  const total = Math.round(
    0.30 * pct(read, chapters) +
    0.35 * pct(mastered, c.cards.length) +
    0.35 * pct(qRight, c.quiz.length)
  );
  return { chapters, read, cards: c.cards.length, mastered, due, seen, quiz: c.quiz.length, qRight, qSeen, wrong, total };
}

/* =====================================================================
   ROUTER
   ===================================================================== */

const routes = [
  [/^\/?$/, viewHome, "home"],
  [/^\/faecher$/, viewCourses, "faecher"],
  [/^\/fach\/([^/]+)$/, (m) => viewCourse(m[1]), "faecher"],
  [/^\/fach\/([^/]+)\/kapitel\/([^/]+)$/, (m) => viewChapter(m[1], m[2]), "faecher"],
  [/^\/karten(?:\/([^/]+))?$/, (m) => viewCards(m[1]), "karten"],
  [/^\/quiz(?:\/([^/]+))?$/, (m) => viewQuizSetup(m[1]), "quiz"],
  [/^\/pruefung(?:\/([^/]+))?$/, (m) => viewExamSetup(m[1]), "pruefung"],
  [/^\/plan$/, viewPlan, "plan"],
  [/^\/suche$/, viewSearch, "suche"]
];

let cleanup = null;

function render() {
  if (cleanup) { cleanup(); cleanup = null; }
  const hash = decodeURIComponent(location.hash.replace(/^#/, "")) || "/";
  const [path, query] = hash.split("?");
  const params = new URLSearchParams(query || "");
  let matched = false;
  for (const [re, fn, nav] of routes) {
    const m = path.match(re);
    if (m) {
      matched = true;
      $$(".nav a").forEach(a => { if (a.dataset.nav === nav) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
      fn(m, params);
      break;
    }
  }
  if (!matched) viewHome();
  $("#nav").classList.remove("open");
  $("#menuToggle").setAttribute("aria-expanded", "false");
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", render);

/* =====================================================================
   BAUSTEINE
   ===================================================================== */

function kicker(num, text) {
  return `<p class="label kicker"><span class="num">${esc(num)}</span> / ${esc(text)}</p>`;
}

function emptyState() {
  return `<div class="empty stack">
    <p class="label"><span class="num">00</span> / Noch leer</p>
    <h2 class="heading">Die Inhalte werden gerade eingelesen.</h2>
    <p class="lede">Sobald die Unterlagen aus dem Drive-Ordner übertragen sind, erscheinen hier alle Fächer mit Skript, Karteikarten und Quiz.</p>
  </div>`;
}

function bar(label, value, max, focus) {
  const p = pct(value, max);
  return `<div class="bar-row"><span>${esc(label)}</span><div class="bar${focus ? " focus" : ""}"><i style="width:${p}%"></i></div><b>${p}%</b></div>`;
}

function courseCard(c, idx) {
  const s = courseStats(c);
  const d = daysUntil(examDate(c));
  const exam = examDate(c)
    ? `<span class="tag${d !== null && d <= 2 ? " tag--ember" : ""}">${d === 0 ? "Heute" : d < 0 ? "Vorbei" : "in " + d + " T"} · ${fmtDate(examDate(c))}</span>`
    : `<span class="tag">Termin offen</span>`;
  return `<a class="panel subject-card" href="#/fach/${c.id}">
    <p class="label"><span class="num">${pad2(idx + 1)}</span> / ${esc(c.short || c.title)}</p>
    <h3 class="heading">${esc(c.title)}</h3>
    <div>${exam}</div>
    <div class="meta">
      ${bar("Gelesen", s.read, s.chapters)}
      ${bar("Karten sicher", s.mastered, s.cards)}
      ${bar("Quiz richtig", s.qRight, s.quiz, true)}
    </div>
  </a>`;
}

function courseTabs(c, active) {
  const t = (href, key, label) => `<a href="${href}"${active === key ? ' aria-current="page"' : ""}>${label}</a>`;
  return `<nav class="tabs" aria-label="Bereiche">
    ${t("#/fach/" + c.id, "skript", "Skript")}
    ${t("#/karten/" + c.id, "karten", "Karteikarten · " + c.cards.length)}
    ${t("#/quiz/" + c.id, "quiz", "Quiz · " + c.quiz.length)}
    ${t("#/pruefung/" + c.id, "pruefung", "Probeprüfung")}
  </nav>`;
}

/* =====================================================================
   VIEWS
   ===================================================================== */

function viewHome() {
  if (!COURSES.length) {
    app.innerHTML = `<section class="hero">${kicker("01", "Lern Stucks")}
      <h1 class="statement">Eine Woche. Jede Prüfung 1,0<span class="cursor"></span></h1></section>${emptyState()}`;
    return;
  }
  const all = COURSES.map(courseStats);
  const due = all.reduce((n, s) => n + s.due, 0);
  const wrong = all.reduce((n, s) => n + s.wrong, 0);
  const total = Math.round(all.reduce((n, s) => n + s.total, 0) / all.length);
  const next = COURSES
    .filter(c => examDate(c) && daysUntil(examDate(c)) >= 0)
    .sort((a, b) => examDate(a).localeCompare(examDate(b)))[0];

  app.innerHTML = `
    <section class="hero">
      ${kicker("01", "Prüfungswoche")}
      <h1 class="statement">Eine Woche. Jede Prüfung <span class="glow">1,0</span>.</h1>
      <p class="lede">${COURSES.length} Fächer, ${COURSES.reduce((n, c) => n + c.chapters.length, 0)} Kapitel, ${COURSES.reduce((n, c) => n + c.cards.length, 0)} Karteikarten, ${COURSES.reduce((n, c) => n + c.quiz.length, 0)} Quizfragen. Lesen, abfragen, wiederholen.</p>
      <span class="neon" aria-hidden="true"></span>
    </section>

    ${resumePanel()}
    <section class="block grid">
      <div class="panel stack">
        <p class="label">Gesamtfortschritt</p>
        <p class="countdown">${total}%</p>
        <p class="caption">30 % gelesen, 35 % Karten sicher, 35 % Quiz richtig.</p>
      </div>
      <div class="panel stack">
        <p class="label">Heute fällig</p>
        <p class="countdown">${due}</p>
        <div class="btn-row"><a class="btn btn--primary" href="#/karten">Karten lernen →</a></div>
      </div>
      <div class="panel stack">
        <p class="label">Offene Fehler</p>
        <p class="countdown${wrong ? " ember" : ""}">${wrong}</p>
        <div class="btn-row"><a class="btn" href="#/quiz?modus=fehler">Fehler wiederholen →</a></div>
      </div>
      ${next ? `<div class="panel stack">
        <p class="label">Nächste Prüfung</p>
        <p class="countdown">${daysUntil(examDate(next)) === 0 ? "Heute" : daysUntil(examDate(next)) + " Tage"}</p>
        <p class="caption">${esc(next.title)} · ${fmtDate(examDate(next))}</p>
      </div>` : `<div class="panel stack">
        <p class="label">Prüfungstermine</p>
        <p class="lede">Trag deine Termine ein, dann plant die Seite deine Woche.</p>
        <div class="btn-row"><a class="btn" href="#/plan">Termine setzen →</a></div>
      </div>`}
    </section>

    <section class="block">
      ${kicker("02", "Fächer")}
      <h2 class="title" style="margin-top:var(--space-3)">Wo du stehst.</h2>
      <div class="grid" style="margin-top:var(--space-4)">${COURSES.map(courseCard).join("")}</div>
    </section>

    <section class="block panel stack">
      <p class="label">So lernst du hier</p>
      <div class="prose">
        <ol>
          <li><strong>Skript lesen</strong> und jedes Kapitel als gelesen markieren. Die Kästen „Prüfungsrelevant“ zuerst.</li>
          <li><strong>Karteikarten</strong> jeden Tag: Fällige Karten wandern bei „Gewusst“ ein Fach weiter (1 → 2 → 4 → 7 Tage).</li>
          <li><strong>Quiz</strong> nach jedem Kapitel. Falsche Antworten landen bei den Fehlern, bis du sie richtig beantwortest.</li>
          <li><strong>Probeprüfung</strong> am Vortag, auf Zeit, ohne Hilfe. Ziel: 95 % und mehr.</li>
        </ol>
      </div>
    </section>`;
  bindResume();
}

function activeRound() {
  const a = store.data.active;
  if (!a || !a.items || !a.items.length) return null;
  const items = a.items.map(x => ({ co: course(x.c), i: x.i, order: x.o, seed: x.s })).filter(x => x.co && x.co.quiz[x.i]);
  if (items.length !== a.items.length) { store.data.active = null; store.save(); return null; }
  return { a, items };
}

function resumePanel() {
  const r = activeRound();
  const l = store.data.last && course(store.data.last.c);
  const lch = l && l.chapters.find(x => x.id === store.data.last.ch);
  if (!r && !lch) return "";
  return `<section class="block grid">
    ${r ? `<div class="panel panel--lit stack">
      <p class="label">Laufende ${r.a.practice ? "Quizrunde" : "Probeprüfung"}</p>
      <p class="heading">Frage ${Math.min(r.a.pos + 1, r.items.length)} von ${r.items.length}${r.a.c && course(r.a.c) ? " · " + esc(course(r.a.c).short) : ""}</p>
      <div class="btn-row"><button class="btn btn--primary" id="resumeRound">Fortsetzen →</button><button class="btn" id="dropRound">Verwerfen</button></div>
    </div>` : ""}
    ${lch ? `<div class="panel stack">
      <p class="label">Weiterlesen</p>
      <p class="heading">${esc(lch.title)}</p>
      <p class="caption">${esc(l.short || l.title)}</p>
      <div class="btn-row"><a class="btn" href="#/fach/${l.id}/kapitel/${lch.id}">Öffnen →</a></div>
    </div>` : ""}
  </section>`;
}

function bindResume() {
  const rb = $("#resumeRound"), db = $("#dropRound");
  if (rb) rb.addEventListener("click", resumeRound);
  if (db) db.addEventListener("click", () => { store.data.active = null; store.save(); render(); });
}

function resumeRound() {
  const r = activeRound();
  if (!r) return render();
  runQuiz(r.items, { c: r.a.c ? course(r.a.c) : null, practice: r.a.practice, timeLimit: r.a.timeLimit, resume: r.a });
}

function viewCourses() {
  app.innerHTML = `${kicker("02", "Fächer")}
    <h1 class="title" style="margin-top:var(--space-3)">Alle Fächer.</h1>
    ${COURSES.length ? `<div class="grid" style="margin-top:var(--space-6)">${COURSES.map(courseCard).join("")}</div>` : `<div class="block">${emptyState()}</div>`}`;
}

function viewCourse(id) {
  const c = course(id);
  if (!c) return viewCourses();
  const idx = COURSES.indexOf(c);
  const s = courseStats(c);
  app.innerHTML = `
    <section class="hero">
      ${kicker(pad2(idx + 1), c.short || "Fach")}
      <h1 class="title">${esc(c.title)}</h1>
      ${c.intro ? `<p class="lede">${c.intro}</p>` : ""}
    </section>
    ${courseTabs(c, "skript")}
    <div class="grid" style="margin-top:var(--space-4)">
      <div class="panel stack">${bar("Gelesen", s.read, s.chapters)}${bar("Karten sicher", s.mastered, s.cards)}${bar("Quiz richtig", s.qRight, s.quiz, true)}</div>
      <div class="panel stack"><p class="label">Prüfung</p>
        <p class="heading">${examDate(c) ? fmtDate(examDate(c)) + (daysUntil(examDate(c)) >= 0 ? " · in " + daysUntil(examDate(c)) + " Tagen" : "") : "Termin offen"}</p>
        <div class="btn-row"><a class="btn" href="#/plan">Termin ändern</a></div></div>
    </div>
    <section class="block">
      <p class="label">Kapitel</p>
      <ul class="results">
        ${c.chapters.map((ch, i) => {
          const done = store.data.read[c.id + ":" + ch.id];
          const nq = c.quiz.filter(q => q.ch === ch.id).length;
          const nk = c.cards.filter(k => k.ch === ch.id).length;
          return `<li><a href="#/fach/${c.id}/kapitel/${ch.id}">
            <span class="label"><span class="num">${pad2(i + 1)}</span>${done ? " / <span class=\"teal\">gelesen ■</span>" : ""}</span>
            <span class="heading" style="display:block;margin-top:6px">${esc(ch.title)}</span>
            <p>${nk} Karten · ${nq} Quizfragen</p></a></li>`;
        }).join("")}
      </ul>
    </section>`;
}

function viewChapter(id, chId) {
  const c = course(id);
  if (!c) return viewCourses();
  const i = c.chapters.findIndex(ch => ch.id === chId);
  if (i < 0) return viewCourse(id);
  const ch = c.chapters[i];
  const key = c.id + ":" + ch.id;
  const prev = c.chapters[i - 1], next = c.chapters[i + 1];
  store.data.last = { c: c.id, ch: ch.id, t: Date.now() };
  store.save();
  const nq = c.quiz.filter(q => q.ch === ch.id).length;
  const nk = c.cards.filter(k => k.ch === ch.id).length;

  app.innerHTML = `
    ${kicker(pad2(COURSES.indexOf(c) + 1), c.short || c.title)}
    ${courseTabs(c, "skript")}
    <div class="reader">
      <aside class="toc" aria-label="Kapitel">
        <p class="label">Inhalt</p>
        <ol>${c.chapters.map((x, j) => `<li><a href="#/fach/${c.id}/kapitel/${x.id}"${j === i ? ' aria-current="true"' : ""}>
          <span class="n">${pad2(j + 1)}</span><span>${esc(x.title)}</span><span class="done">${store.data.read[c.id + ":" + x.id] ? "■" : ""}</span></a></li>`).join("")}</ol>
      </aside>
      <article>
        <p class="label"><span class="num">Kapitel ${pad2(i + 1)}</span> / ${c.chapters.length}</p>
        <div class="prose" style="margin-top:var(--space-3)"><h2>${esc(ch.title)}</h2>${ch.html}</div>
        <div class="chapter-foot">
          <div class="btn-row">
            <button class="btn ${store.data.read[key] ? "" : "btn--primary"}" id="markRead">${store.data.read[key] ? "Gelesen ■" : "Als gelesen markieren"}</button>
            ${nk ? `<a class="btn" href="#/karten/${c.id}?kapitel=${ch.id}">${nk} Karten</a>` : ""}
            ${nq ? `<a class="btn" href="#/quiz/${c.id}?kapitel=${ch.id}&start=1">${nq} Fragen testen</a>` : ""}
          </div>
          <div class="btn-row">
            ${prev ? `<a class="btn" href="#/fach/${c.id}/kapitel/${prev.id}">← Zurück</a>` : ""}
            ${next ? `<a class="btn" href="#/fach/${c.id}/kapitel/${next.id}">Weiter →</a>` : ""}
          </div>
        </div>
      </article>
    </div>`;

  $("#markRead").addEventListener("click", () => {
    if (store.data.read[key]) delete store.data.read[key];
    else store.data.read[key] = Date.now();
    store.save();
    viewChapter(id, chId);
  });
}

/* ---------- Karteikarten ---------- */

function viewCards(id) {
  const params = new URLSearchParams((location.hash.split("?")[1]) || "");
  const chFilter = params.get("kapitel");
  const mode = params.get("modus") || "faellig"; // faellig | alle
  const c = id ? course(id) : null;
  const pool = [];
  (c ? [c] : COURSES).forEach(co => co.cards.forEach((card, i) => {
    if (chFilter && card.ch !== chFilter) return;
    const st = cardState(co.id, i);
    if (mode === "alle" || isDue(st)) pool.push({ co, card: instantiate(card, newSeed()), i, st });
  }));
  // neue und schwache Karten zuerst, sonst gemischt
  const deck = shuffle(pool).sort((a, b) => a.st.box - b.st.box);

  const boxes = [0, 0, 0, 0, 0];
  (c ? [c] : COURSES).forEach(co => co.cards.forEach((card, i) => {
    if (chFilter && card.ch !== chFilter) return;
    boxes[Math.min(cardState(co.id, i).box, 4)]++;
  }));

  const header = `${kicker("03", c ? (c.short || c.title) : "Alle Fächer")}
    ${c ? courseTabs(c, "karten") : `<h1 class="title" style="margin-top:var(--space-3)">Karteikarten.</h1>`}
    <div class="setup">
      <div class="field"><label for="cSel">Fach</label>
        <select id="cSel"><option value="">Alle Fächer</option>${COURSES.map(x => `<option value="${x.id}"${c && c.id === x.id ? " selected" : ""}>${esc(x.title)}</option>`).join("")}</select></div>
      ${c ? `<div class="field"><label for="chSel">Kapitel</label>
        <select id="chSel"><option value="">Alle Kapitel</option>${c.chapters.map(ch => `<option value="${ch.id}"${chFilter === ch.id ? " selected" : ""}>${esc(ch.title)}</option>`).join("")}</select></div>` : ""}
      <div class="field"><label for="mSel">Auswahl</label>
        <select id="mSel"><option value="faellig"${mode === "faellig" ? " selected" : ""}>Nur fällige</option><option value="alle"${mode === "alle" ? " selected" : ""}>Alle (Pauken)</option></select></div>
    </div>
    <div class="leitner">${boxes.map((n, b) => `<div><b>${n}</b>${b === 0 ? "Neu" : "Fach " + b}</div>`).join("")}</div>`;

  const go = () => {
    const cs = $("#cSel").value, chs = $("#chSel") ? $("#chSel").value : "", ms = $("#mSel").value;
    const q = new URLSearchParams();
    if (chs && cs === (c && c.id)) q.set("kapitel", chs);
    if (ms !== "faellig") q.set("modus", ms);
    location.hash = "#/karten" + (cs ? "/" + cs : "") + (q.toString() ? "?" + q : "");
  };

  let pos = 0, flipped = false, right = 0;

  function draw() {
    if (!COURSES.length) { app.innerHTML = header + `<div class="block">${emptyState()}</div>`; bindSetup(); return; }
    if (pos >= deck.length) {
      app.innerHTML = header + `<div class="card-stage panel stack">
        <p class="label">Runde fertig</p>
        <h2 class="title">${deck.length ? `${right} von ${deck.length} gewusst.` : "Nichts fällig."}</h2>
        <p class="lede">${deck.length ? "Was du nicht wusstest, kommt morgen wieder." : "Alle Karten sind eingeplant. Wähle „Alle (Pauken)“, um trotzdem zu lernen."}</p>
        <div class="btn-row"><a class="btn btn--primary" href="#/quiz${c ? "/" + c.id : ""}">Weiter zum Quiz →</a></div></div>`;
      bindSetup();
      return;
    }
    const { co, card } = deck[pos];
    app.innerHTML = header + `<div class="card-stage">
      <div class="quiz-progress"><p class="label"><span class="num">${pad2(pos + 1)}</span> / ${pad2(deck.length)} · ${esc(co.short || co.title)}</p>
      <p class="caption"><span class="kbd">Leertaste</span> umdrehen · <span class="kbd">1</span> <span class="kbd">2</span> <span class="kbd">3</span> bewerten</p></div>
      <div class="bar focus" style="margin:10px 0 var(--space-3)"><i style="width:${pct(pos, deck.length)}%"></i></div>
      <button class="flashcard" id="fc" aria-live="polite">
        <span class="q">${card.q}</span>
        ${flipped ? `<span class="a">${card.a}</span>` : `<span class="caption hint">Erst selbst laut beantworten, dann umdrehen.</span>`}
      </button>
      ${flipped ? `<div class="rate-row">
        <button class="btn btn--ember" data-r="0">Nicht gewusst<small>zurück auf Fach 1</small></button>
        <button class="btn" data-r="1">Unsicher<small>bleibt im Fach</small></button>
        <button class="btn btn--primary" data-r="2">Gewusst<small>ein Fach weiter</small></button>
      </div>` : ""}
    </div>`;
    bindSetup();
    $("#fc").addEventListener("click", () => { flipped = !flipped; draw(); });
    $$("[data-r]").forEach(b => b.addEventListener("click", () => rate(+b.dataset.r)));
  }

  function rate(r) {
    const item = deck[pos];
    const st = Object.assign({ box: 0, due: 0 }, item.st);
    if (r === 0) st.box = 1;
    else if (r === 1) st.box = Math.max(1, st.box);
    else { st.box = Math.min(5, st.box + 1); right++; }
    st.due = dayNum(today()) + (r === 0 ? 0 : BOX_DAYS[Math.min(st.box, 5) - 1] || 1);
    if (r === 0) st.due = dayNum(today()) + 1;
    store.data.cards[cardKey(item.co.id, item.i)] = st;
    store.save();
    if (r === 0 && mode === "alle") deck.push(item); // beim Pauken nochmal ans Ende
    pos++; flipped = false; draw();
  }

  function bindSetup() {
    ["#cSel", "#chSel", "#mSel"].forEach(s => { const el = $(s); if (el) el.addEventListener("change", go); });
  }

  const onKey = (e) => {
    if (e.target.matches("input, select, textarea")) return;
    if (e.code === "Space") { e.preventDefault(); if (pos < deck.length) { flipped = !flipped; draw(); } }
    if (flipped && ["Digit1", "Digit2", "Digit3"].includes(e.code)) rate(+e.code.slice(-1) - 1);
  };
  document.addEventListener("keydown", onKey);
  cleanup = () => document.removeEventListener("keydown", onKey);
  draw();
}

/* ---------- Quiz ---------- */

function quizPool(c, chFilter, mode) {
  const pool = [];
  (c ? [c] : COURSES).forEach(co => co.quiz.forEach((q, i) => {
    if (chFilter && q.ch !== chFilter) return;
    if (mode === "fehler" && !store.data.wrong[quizKey(co.id, i)]) return;
    if (mode === "neu" && store.data.quiz[quizKey(co.id, i)]) return;
    pool.push({ co, q, i });
  }));
  return pool;
}

function viewQuizSetup(id) {
  const params = new URLSearchParams((location.hash.split("?")[1]) || "");
  const c = id ? course(id) : null;
  const chFilter = params.get("kapitel") || "";
  const mode = params.get("modus") || "alle";
  if (params.get("start")) {
    // „start“ aus der Adresse nehmen, damit ein Neuladen die laufende Runde nicht überschreibt
    const q = new URLSearchParams(params); q.delete("start");
    window.history.replaceState(null, "", "#/quiz" + (c ? "/" + c.id : "") + (q.toString() ? "?" + q : ""));
    return runQuiz(shuffle(quizPool(c, chFilter, mode)), { c, practice: true });
  }

  app.innerHTML = `${kicker("04", c ? (c.short || c.title) : "Alle Fächer")}
    ${c ? courseTabs(c, "quiz") : `<h1 class="title" style="margin-top:var(--space-3)">Quiz.</h1>`}
    <p class="lede" style="margin-top:var(--space-3)">Sofortiges Feedback mit Erklärung. Falsche Antworten kommen in deine Fehlerliste.</p>
    ${resumePanel()}
    <div class="setup">
      <div class="field"><label for="cSel">Fach</label>
        <select id="cSel"><option value="">Alle Fächer</option>${COURSES.map(x => `<option value="${x.id}"${c && c.id === x.id ? " selected" : ""}>${esc(x.title)}</option>`).join("")}</select></div>
      ${c ? `<div class="field"><label for="chSel">Kapitel</label>
        <select id="chSel"><option value="">Alle Kapitel</option>${c.chapters.map(ch => `<option value="${ch.id}"${chFilter === ch.id ? " selected" : ""}>${esc(ch.title)}</option>`).join("")}</select></div>` : ""}
      <div class="field"><label for="mSel">Fragen</label>
        <select id="mSel">
          <option value="alle"${mode === "alle" ? " selected" : ""}>Alle</option>
          <option value="neu"${mode === "neu" ? " selected" : ""}>Noch nie beantwortet</option>
          <option value="fehler"${mode === "fehler" ? " selected" : ""}>Nur meine Fehler</option>
        </select></div>
      <div class="field"><label for="nSel">Anzahl</label><input id="nSel" type="number" min="1" value="20"></div>
      <button class="btn btn--primary" id="startQuiz">Start →</button>
    </div>
    <p class="caption" id="poolInfo" style="margin-top:var(--space-2)"></p>
    ${COURSES.length ? "" : `<div class="block">${emptyState()}</div>`}`;

  const info = () => {
    const cc = course($("#cSel").value);
    const ch = $("#chSel") && cc === c ? $("#chSel").value : "";
    const n = quizPool(cc, ch, $("#mSel").value).length;
    $("#poolInfo").textContent = n + " passende Fragen.";
    $("#startQuiz").disabled = !n;
  };
  bindResume();
  $("#cSel").addEventListener("change", () => { location.hash = "#/quiz" + ($("#cSel").value ? "/" + $("#cSel").value : "") + "?modus=" + $("#mSel").value; });
  ["#chSel", "#mSel"].forEach(s => { const el = $(s); if (el) el.addEventListener("change", info); });
  info();
  $("#startQuiz").addEventListener("click", () => {
    const cc = course($("#cSel").value);
    const ch = $("#chSel") && cc === c ? $("#chSel").value : "";
    const n = Math.max(1, +$("#nSel").value || 20);
    runQuiz(shuffle(quizPool(cc, ch, $("#mSel").value)).slice(0, n), { c: cc, practice: true });
  });
}

function recordAnswer(co, i, ok) {
  const k = quizKey(co.id, i);
  const r = store.data.quiz[k] || { n: 0, ok: 0 };
  r.n++; if (ok) r.ok++; r.last = ok;
  store.data.quiz[k] = r;
  // Fehlerliste: falsch → rein, richtig → sofort raus.
  // Vorher brauchte es zwei richtige Antworten; dadurch blieben richtig beantwortete Fragen als Fehler stehen.
  if (!ok) store.data.wrong[k] = 1;
  else delete store.data.wrong[k];
  store.save();
}

function shuffledOptions(q) {
  const order = shuffle(q.o.map((_, j) => j));
  if (q.fixed) return q.o.map((_, j) => j); // z. B. Richtig/Falsch
  return order;
}

function isMulti(q) { return Array.isArray(q.a); }
// Antwort-Indizes vereinheitlichen: Zahlen, ohne Duplikate, numerisch sortiert.
// So zählt eine richtige Auswahl auch dann, wenn sie als Text ("2") oder als einzelne Zahl
// statt als Liste vorliegt (z. B. aus einem gespeicherten oder importierten Fortschritt).
function normAns(x) {
  const arr = Array.isArray(x) ? x : [x];
  return Array.from(new Set(arr.map(Number).filter(n => Number.isInteger(n)))).sort((m, n) => m - n);
}
function isRight(q, ans) {
  if (ans === null || ans === undefined) return false;
  const a = normAns(q.a), b = normAns(ans);
  return a.length === b.length && a.every((v, i) => v === b[i]);
}
function answerText(q, ans) {
  if (ans === null || ans === undefined) return "";
  return isMulti(q) ? (ans.length ? ans.map(j => q.o[j]).join(" · ") : "keine Auswahl") : q.o[ans];
}

function runQuiz(items, opts) {
  const { c, practice, timeLimit, resume } = opts;
  if (!items.length) {
    app.innerHTML = `<div class="quiz panel stack"><p class="label">Quiz</p><h2 class="title">Keine passenden Fragen.</h2>
      <div class="btn-row"><a class="btn" href="#/quiz${c ? "/" + c.id : ""}">Zurück</a></div></div>`;
    return;
  }
  let pos = 0, score = 0;
  let answered = null;   // Index (Einfachwahl) oder Array (Mehrfachwahl), gesetzt nach „Prüfen“ bzw. Wahl
  let picked = [];       // Auswahl bei Mehrfachwahl vor dem Prüfen
  let answers = [];
  // Einträge mit gen() bekommen einen Startwert; er wird mitgespeichert, damit dieselben Zahlen wiederkommen
  const prepared = items.map(it => {
    const raw = it.co.quiz[it.i];
    const seed = raw.gen ? (it.seed === undefined || it.seed === null ? newSeed() : it.seed) : undefined;
    const q = instantiate(raw, seed);
    const order = it.order && it.order.length === q.o.length ? it.order : shuffledOptions(q);
    return Object.assign({}, it, { q, seed, order });
  });
  let started = Date.now();
  if (resume) {
    pos = resume.pos || 0; score = resume.score || 0; answers = resume.answers || [];
    answered = resume.answered === undefined ? null : resume.answered;
    picked = resume.picked || [];
    started = resume.started || started;
  }
  // Laufende Runde in localStorage sichern, damit sie ein Neuladen übersteht
  function persist() {
    store.data.active = {
      practice: !!practice, timeLimit: timeLimit || 0, c: c ? c.id : null,
      items: prepared.map(p => ({ c: p.co.id, i: p.i, o: p.order, s: p.seed })),
      pos, score, answers, answered, picked, started
    };
    store.save();
  }
  let timer = null;
  const letters = "ABCDEFGH";

  function timeLeft() { return timeLimit ? Math.max(0, timeLimit - Math.floor((Date.now() - started) / 1000)) : null; }
  function fmtTime(s) { return Math.floor(s / 60) + ":" + pad2(s % 60); }
  function lettersOf(it, js) { return js.map(j => letters[it.order.indexOf(j)]).sort().join(", "); }

  function draw() {
    if (pos >= prepared.length) return finish();
    persist();
    const it = prepared[pos];
    const multi = isMulti(it.q);
    const reveal = answered !== null && practice;
    const ok = reveal && isRight(it.q, answered);
    app.innerHTML = `<div class="quiz">
      <div class="quiz-progress">
        <p class="label"><span class="num">${pad2(pos + 1)}</span> / ${pad2(prepared.length)} · ${esc(it.co.short || it.co.title)}</p>
        <p class="label">${timeLimit ? `Zeit <span class="num" id="clock">${fmtTime(timeLeft())}</span>` : `Richtig <span class="num">${score}</span>`}</p>
      </div>
      <div class="bar focus" style="margin-top:10px"><i style="width:${pct(pos, prepared.length)}%"></i></div>
      <p class="question">${it.q.q}</p>
      ${multi ? `<p class="caption" style="margin:-8px 0 var(--space-3)">Mehrfachauswahl: alle richtigen Antworten wählen, dann prüfen.</p>` : ""}
      <div class="options">${it.order.map((j, k) => {
        let cls = "";
        if (reveal) {
          const good = multi ? it.q.a.includes(j) : j === it.q.a;
          const chosen = multi ? answered.includes(j) : j === answered;
          if (good) cls = " correct";
          else if (chosen) cls = " wrong";
          if (good && multi && !chosen) cls += " missed";
        } else if (multi ? picked.includes(j) : answered === j) cls = " selected";
        return `<button class="option${cls}" data-j="${j}"${reveal ? " disabled" : ""} aria-pressed="${multi ? picked.includes(j) : answered === j}"><span class="k">${letters[k]}</span><span>${it.q.o[j]}</span></button>`;
      }).join("")}</div>
      ${reveal ? `<div class="explain panel ${ok ? "panel--lit" : "panel--warn"} stack">
        <p class="label">${ok ? '<span class="num">Richtig</span>' : '<span style="color:var(--ember)">Falsch</span> · richtig ist ' + (multi ? lettersOf(it, it.q.a) : letters[it.order.indexOf(it.q.a)])}</p>
        ${it.q.e ? `<p style="margin:0">${it.q.e}</p>` : ""}
      </div>` : ""}
      <div class="btn-row" style="margin-top:var(--space-3); justify-content:space-between">
        <a class="btn" href="#/${practice ? "quiz" : "pruefung"}${c ? "/" + c.id : ""}">Abbrechen</a>
        ${multi && practice && answered === null
          ? `<button class="btn btn--primary" id="checkQ"${picked.length ? "" : " disabled"}>Prüfen →</button>`
          : (answered !== null || !practice) ? `<button class="btn btn--primary" id="nextQ"${answered === null ? " disabled" : ""}>${pos + 1 < prepared.length ? "Weiter →" : "Auswerten →"}</button>` : ""}
      </div>
      <p class="caption" style="margin-top:var(--space-2)"><span class="kbd">A</span>–<span class="kbd">${letters[it.order.length - 1]}</span> oder <span class="kbd">1</span>–<span class="kbd">${it.order.length}</span> ${multi ? "an- und abwählen" : "antworten"} · <span class="kbd">Enter</span> ${multi && practice ? "prüfen / weiter" : "weiter"}</p>
    </div>`;
    $$(".option").forEach(b => b.addEventListener("click", () => choose(+b.dataset.j)));
    const nb = $("#nextQ"); if (nb) nb.addEventListener("click", nextQ);
    const cb = $("#checkQ"); if (cb) cb.addEventListener("click", check);
  }

  function choose(j) {
    const it = prepared[pos];
    if (answered !== null && practice) return;
    if (isMulti(it.q)) {
      picked = picked.includes(j) ? picked.filter(x => x !== j) : picked.concat(j);
      if (!practice) { answered = picked.length ? picked.slice() : null; answers[pos] = answered; }
      draw();
      return;
    }
    answered = j;
    answers[pos] = j;
    if (practice) {
      const ok = isRight(it.q, j);
      if (ok) score++;
      recordAnswer(it.co, it.i, ok);
    }
    draw();
  }

  function check() {
    const it = prepared[pos];
    if (!picked.length || answered !== null) return;
    answered = picked.slice();
    answers[pos] = answered;
    const ok = isRight(it.q, answered);
    if (ok) score++;
    recordAnswer(it.co, it.i, ok);
    draw();
  }

  function nextQ() {
    if (answered === null) return;
    pos++; answered = null; picked = []; draw();
  }

  function finish() {
    if (timer) clearInterval(timer);
    if (!practice) {
      score = 0;
      prepared.forEach((it, k) => {
        const ok = isRight(it.q, answers[k]);
        if (ok) score++;
        recordAnswer(it.co, it.i, ok);
      });
    }
    const p = pct(score, prepared.length);
    store.data.active = null;
    store.data.sessions.push({ t: Date.now(), c: c ? c.id : "alle", n: prepared.length, ok: score, exam: !practice });
    store.save();
    const wrongOnes = prepared.map((it, k) => ({ it, k })).filter(({ it, k }) => !isRight(it.q, answers[k]));
    app.innerHTML = `<div class="quiz stack">
      <p class="label"><span class="num">${practice ? "Quiz" : "Probeprüfung"}</span> / Ergebnis</p>
      <p class="result-big ${p >= 95 ? "glow" : p < 50 ? "ember" : ""}">${p}%</p>
      <h2 class="title">${score} von ${prepared.length} richtig. Note etwa ${grade(p)}.</h2>
      <p class="lede">${p >= 95 ? "Das ist 1,0-Niveau. Halte es mit den Karteikarten warm." : "Für die 1,0 brauchst du 95 %. Geh die Fehler unten durch und wiederhole sie im Fehlermodus."}</p>
      <div class="btn-row">
        <a class="btn btn--primary" href="#/quiz${c ? "/" + c.id : ""}?modus=fehler">Fehler wiederholen →</a>
        <a class="btn" href="#/${practice ? "quiz" : "pruefung"}${c ? "/" + c.id : ""}">Neue Runde</a>
      </div>
      ${wrongOnes.length ? `<section class="block"><p class="label">Deine Fehler</p>
        <ul class="results">${wrongOnes.map(({ it, k }) => `<li style="padding:var(--space-3) 0">
          <p class="caption">${esc(it.co.short || it.co.title)}</p>
          <p class="heading" style="margin:6px 0 10px">${it.q.q}</p>
          <p style="margin:0">${answers[k] !== undefined && answers[k] !== null ? `<span style="color:var(--ember)">Deine Antwort:</span> ${answerText(it.q, answers[k])}<br>` : `<span style="color:var(--ember)">Nicht beantwortet.</span><br>`}
          <span class="teal">Richtig:</span> ${answerText(it.q, it.q.a)}</p>
          ${it.q.e ? `<p class="caption" style="margin-top:8px">${it.q.e}</p>` : ""}
        </li>`).join("")}</ul></section>` : ""}
    </div>`;
    cleanup = null;
  }

  const onKey = (e) => {
    if (e.target.matches("input, select, textarea")) return;
    if (pos >= prepared.length) return;
    const it = prepared[pos];
    const k = "ABCDEFGH".indexOf(e.key.toUpperCase());
    const n = /^[1-8]$/.test(e.key) ? +e.key - 1 : k;
    if (e.key.length === 1 && n >= 0 && n < it.order.length && (answered === null || !practice)) { choose(it.order[n]); return; }
    if (e.key === "Enter") {
      e.preventDefault();
      if (isMulti(it.q) && practice && answered === null) check();
      else if (answered !== null) nextQ();
    }
  };
  document.addEventListener("keydown", onKey);
  if (timeLimit) {
    timer = setInterval(() => {
      const el = $("#clock");
      const t = timeLeft();
      if (el) el.textContent = fmtTime(t);
      if (t <= 0) { pos = prepared.length; finish(); }
    }, 1000);
  }
  cleanup = () => { document.removeEventListener("keydown", onKey); if (timer) clearInterval(timer); };
  draw();
}

/* ---------- Probeprüfung ---------- */

function viewExamSetup(id) {
  const c = id ? course(id) : null;
  const total = c ? c.quiz.length : COURSES.reduce((n, x) => n + x.quiz.length, 0);
  app.innerHTML = `${kicker("05", c ? (c.short || c.title) : "Probeprüfung")}
    ${c ? courseTabs(c, "pruefung") : `<h1 class="title" style="margin-top:var(--space-3)">Probeprüfung.</h1>`}
    <p class="lede" style="margin-top:var(--space-3)">Auf Zeit, ohne Feedback zwischendurch. Am Ende siehst du Prozent, Notenschätzung und jeden Fehler mit Erklärung.</p>
    ${resumePanel()}
    <div class="setup">
      <div class="field"><label for="cSel">Fach</label>
        <select id="cSel"><option value="">Alle Fächer gemischt</option>${COURSES.map(x => `<option value="${x.id}"${c && c.id === x.id ? " selected" : ""}>${esc(x.title)}</option>`).join("")}</select></div>
      <div class="field"><label for="nSel">Fragen</label><input id="nSel" type="number" min="5" max="${total}" value="${Math.min(30, total || 30)}"></div>
      <div class="field"><label for="tSel">Minuten</label><input id="tSel" type="number" min="5" value="${Math.min(60, Math.max(10, Math.round(Math.min(30, total || 30) * 1.5)))}"></div>
      <button class="btn btn--primary" id="startExam"${total ? "" : " disabled"}>Prüfung starten →</button>
    </div>
    <div class="panel block stack">
      <p class="label">Notenschlüssel (Orientierung)</p>
      <div class="prose"><table><tr><th>Note</th><td>1,0</td><td>1,3</td><td>1,7</td><td>2,0</td><td>2,3</td><td>2,7</td><td>3,0</td><td>4,0</td></tr>
      <tr><th>ab</th><td>95 %</td><td>90 %</td><td>85 %</td><td>80 %</td><td>75 %</td><td>70 %</td><td>65 %</td><td>50 %</td></tr></table></div>
      <p class="caption">Übliche Prozent-Notenskala. Der echte Schlüssel deiner Prüfung kann abweichen.</p>
    </div>
    ${examHistory(c)}`;
  bindResume();
  $("#cSel").addEventListener("change", () => { location.hash = "#/pruefung" + ($("#cSel").value ? "/" + $("#cSel").value : ""); });
  $("#startExam").addEventListener("click", () => {
    const n = Math.max(1, +$("#nSel").value || 30);
    const t = Math.max(1, +$("#tSel").value || 45) * 60;
    // ausgewogen über Fächer mischen
    const pool = shuffle(quizPool(c, "", "alle")).slice(0, n);
    runQuiz(pool, { c, practice: false, timeLimit: t });
  });
}

function examHistory(c) {
  const list = store.data.sessions.filter(s => s.exam && (!c || s.c === c.id)).slice(-8).reverse();
  if (!list.length) return "";
  return `<section class="block"><p class="label">Letzte Probeprüfungen</p>
    <div class="stack" style="margin-top:var(--space-2)">${list.map(s => {
      const p = pct(s.ok, s.n);
      const name = s.c === "alle" ? "Alle Fächer" : (course(s.c) ? course(s.c).title : s.c);
      return `<div class="bar-row" style="grid-template-columns:200px 1fr 90px"><span>${new Date(s.t).toLocaleDateString("de-DE")} · ${esc(name)}</span><div class="bar${p >= 95 ? " focus" : ""}"><i style="width:${p}%"></i></div><b>${p}% · ${grade(p)}</b></div>`;
    }).join("")}</div></section>`;
}

/* ---------- Lernplan ---------- */

function viewPlan() {
  const rows = COURSES.map((c, i) => `<div class="bar-row" style="grid-template-columns:1fr 200px; font-size:14px">
    <span style="color:var(--ink)"><span class="teal">${pad2(i + 1)}</span> ${esc(c.title)}</span>
    <input type="date" data-exam="${c.id}" value="${examDate(c)}" style="background:var(--ground-raised);color:var(--ink);border:2px solid var(--hairline);font:inherit;padding:8px">
  </div>`).join("");

  // Plan: jeden Tag bis zur letzten Prüfung
  const dated = COURSES.filter(c => examDate(c) && daysUntil(examDate(c)) >= 0)
    .sort((a, b) => examDate(a).localeCompare(examDate(b)));
  let plan = "";
  if (dated.length) {
    const last = daysUntil(examDate(dated[dated.length - 1]));
    const days = [];
    for (let d = 0; d <= last; d++) {
      const date = new Date(today().getTime() + d * 86400000);
      const iso = date.getFullYear() + "-" + pad2(date.getMonth() + 1) + "-" + pad2(date.getDate());
      const examsToday = dated.filter(c => examDate(c) === iso);
      // offene Fächer, nach Dringlichkeit; das nächste bekommt den Fokus
      const open = dated.filter(c => examDate(c) > iso);
      const focus = open[0];
      const second = open[1];
      const tasks = [];
      if (examsToday.length) examsToday.forEach(c => tasks.push(`<span class="ember">Prüfung: ${esc(c.title)}</span> · morgens nur Karteikarten, keine neuen Themen.`));
      if (focus) {
        const left = daysUntil(examDate(focus)) - d;
        if (left === 1) tasks.push(`<strong>${esc(focus.title)}</strong>: Probeprüfung auf Zeit, danach nur noch die Fehler.`);
        else tasks.push(`<strong>${esc(focus.title)}</strong>: ${left <= 3 ? "Quiz aller Kapitel + Fehler wiederholen" : "Skript lesen, nach jedem Kapitel das Kapitelquiz"}.`);
      }
      if (second) tasks.push(`${esc(second.title)}: fällige Karteikarten.`);
      tasks.push(`Alle Fächer: fällige Karteikarten (≈ 20 min).`);
      days.push(`<li style="padding:var(--space-2) 0"><p class="label"><span class="num">${d === 0 ? "Heute" : date.toLocaleDateString("de-DE", { weekday: "long" })}</span> / ${date.toLocaleDateString("de-DE", { day: "2-digit", month: "2-digit" })}</p>
        <div class="prose" style="margin-top:8px"><ul>${tasks.map(t => `<li>${t}</li>`).join("")}</ul></div></li>`);
    }
    plan = `<section class="block"><p class="label">Dein Plan</p><ul class="results">${days.join("")}</ul></section>`;
  }

  app.innerHTML = `${kicker("06", "Lernplan")}
    <h1 class="title" style="margin-top:var(--space-3)">Termine rein. Plan raus.</h1>
    <p class="lede" style="margin-top:var(--space-3)">Trag die Prüfungstermine ein. Der Plan legt das jeweils nächste Fach in den Fokus und hält die anderen mit Karteikarten warm.</p>
    <div class="panel stack block">${rows || emptyState()}</div>
    ${plan}`;
  $$("[data-exam]").forEach(inp => inp.addEventListener("change", () => {
    if (inp.value) store.data.exams[inp.dataset.exam] = inp.value;
    else delete store.data.exams[inp.dataset.exam];
    store.save();
    viewPlan();
  }));
}

/* ---------- Suche ---------- */

let searchIndex = null;
function buildIndex() {
  searchIndex = [];
  COURSES.forEach(c => {
    c.chapters.forEach(ch => searchIndex.push({ type: "Kapitel", c, title: ch.title, text: stripHtml(ch.html), href: `#/fach/${c.id}/kapitel/${ch.id}` }));
    c.cards.forEach(k => searchIndex.push({ type: "Karte", c, title: stripHtml(k.q), text: stripHtml(k.a), href: `#/karten/${c.id}?modus=alle${k.ch ? "&kapitel=" + k.ch : ""}` }));
  });
}

function viewSearch(_, params) {
  const q = (params.get("q") || "").trim();
  if (!searchIndex) buildIndex();
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  const hits = terms.length ? searchIndex.filter(e => {
    const hay = (e.title + " " + e.text).toLowerCase();
    return terms.every(t => hay.includes(t));
  }).slice(0, 60) : [];
  const snippet = (text) => {
    const low = text.toLowerCase();
    const at = Math.max(0, low.indexOf(terms[0]) - 60);
    let s = esc(text.slice(at, at + 220));
    terms.forEach(t => { s = s.replace(new RegExp("(" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "gi"), "<mark>$1</mark>"); });
    return (at ? "… " : "") + s + " …";
  };
  app.innerHTML = `${kicker("07", "Suche")}
    <h1 class="title" style="margin-top:var(--space-3)">${hits.length} Treffer für „${esc(q)}“.</h1>
    <ul class="results prose" style="max-width:none">${hits.map(h => `<li><a href="${h.href}">
      <span class="label"><span class="num">${h.type}</span> / ${esc(h.c.short || h.c.title)}</span>
      <span class="heading" style="display:block;margin-top:6px">${esc(h.title)}</span>
      <p>${snippet(h.text)}</p></a></li>`).join("")}</ul>`;
}

/* =====================================================================
   GLOBALE BEDIENUNG
   ===================================================================== */

(function setupChrome() {
  const themeBtn = $("#themeToggle");
  const setLabel = () => { themeBtn.textContent = document.documentElement.dataset.theme === "paper" ? "Night" : "Paper"; };
  setLabel();
  themeBtn.addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "paper" ? "night" : "paper";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("ls-theme", next); } catch (e) {}
    setLabel();
  });

  $("#menuToggle").addEventListener("click", () => {
    const open = $("#nav").classList.toggle("open");
    $("#menuToggle").setAttribute("aria-expanded", String(open));
  });

  let t = null;
  $("#search").addEventListener("input", (e) => {
    clearTimeout(t);
    const v = e.target.value;
    t = setTimeout(() => { location.hash = v.trim() ? "#/suche?q=" + encodeURIComponent(v) : "#/"; }, 250);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "/" && !e.target.matches("input, select, textarea")) { e.preventDefault(); $("#search").focus(); }
  });

  $("#exportBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(store.data, null, 1)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "lernstand-" + new Date().toISOString().slice(0, 10) + ".json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
  $("#importBtn").addEventListener("click", () => $("#importFile").click());
  $("#importFile").addEventListener("change", async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    try {
      store.data = Object.assign(store.data, JSON.parse(await f.text()));
      store.save();
      render();
    } catch (err) { /* ungültige Datei ignorieren */ }
  });
})();

function updateStorageNote() {
  const el = $("#storageNote");
  if (!el) return;
  if (!store.ok) { el.innerHTML = '<span class="ember">Speichern nicht möglich</span> (privates Fenster oder gesperrte Website-Daten). Sichere deinen Fortschritt über „Fortschritt sichern“.'; return; }
  const t = store.data.savedAt ? new Date(store.data.savedAt).toLocaleString("de-DE", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : "";
  el.textContent = "Fortschritt wird automatisch in diesem Browser gespeichert (localStorage)" + (t ? " · zuletzt " + t + "." : ".");
}
updateStorageNote();
render();
