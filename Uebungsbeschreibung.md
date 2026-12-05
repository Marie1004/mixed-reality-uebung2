
# Übungen am 24.11. und 1.12

## 1. Schritt Entwickeln von WebXR-Anwendungen mit VS Code und Three.js

Wenn Sie bereits bei mir Computergrafik gehört haben, kennen Sie schon das Buch, auf das ich mich in dieser LV stütze:

AR and VR Using the WebXR API (Sie können das Buch im Netz der HTW bzw. über VPN von zu Hause frei herunterladen.)

In dem Buch wird mit den Grundlagen zu WebGL begonnen und dann zu Three.js übergegangen. Das haben wir so in Computergrafik als Grundlage genommen. In den weiteren Kapiteln geht es dann aber um WebXR. Diese Schritte werden wir hier nachvollziehen.

Zunächst bitte das Repo zum Buch erneut klonen, damit Sie einfach ein Mirror-Repo in Github erstellen können

```
git clone --bare https://github.com/Apress/ar-vr-using-webxr-api.git
```

Neues Repo in Github anlegen, z. B. MRUebung2WS26

```
cd ar-vr-using-webxr-api.git

git push --mirror https://github.com/xxxuser/MRUebung2WS26.git

cd ..
```

-> Achtung das rm -rf geht bei mir nicht, über Windows den Ordner "ar-vr-using-webxr-api.git" löschen

Dann

```
git clone https://github.com/xxxuser/MRUebung2WS26.git

cd MRUebung2WS26
```

Unter GitHub bei Settings -> Pages -> das Repo veröffentlichen, Branch "main" auswählen.

Wenn Sie wie ich nur den kostenfreien Account haben, wird das Repo nun dennoch nicht veröffentlicht, stattdessen ist immer noch MRUebung1WS26 "live", da Github mit kostenfreien Accounts immer nur die Veröffentlichung eines Repos zulässt.

(Haben Sie einen Studierenden-Account, müssten auch mehrere Repos parallel live sein können. In diesem Fall können Sie sich den folgenden Schritt sparen.)

Also bei kostenfreiem Account das Repo wechseln: MRUebung1WS26, dort über Settings zu Pages.
Dort nun "Unpublish" auswählen. Dann wieder das Repo zu MRUebung2WS26 wechseln. Wir sehen, das neue Repo ist bereits live. (Manchmal dauert es allerdings auch etwas. Ggf. ab und zu den Reload-Button des Web-Browsers betätigen.)

Wir sehen nun nur die Buch-Seite, wir müssen noch zu den Beispielen wechseln. 
Ein Weg dies zu tun ist, im Webbrowser

https://xxxuser.github.io/MRUebung2WS26/ch8_Ex7_Parts_1_2/

also direkt das Unterverzeichnis aufzurufen. In Firefox (oder Chrome) ist jetzt eine Art Mauer aus Ziegelsteinen zu sehen und ein VR-Button. Man kann die Szene mit der Mouse drehen. Nach Betätigen des VR-Buttons sehen wir Ansichten für linkes und rechtes Auge, mit "ESC" kehren wir wieder zurück.

Rufen wir im Browser:

https://xxxuser.github.io/MRUebung2WS26/ch7_ex6/Part1_Floating-Cube/

auf, gibt es ein Problem, in der Konsole sehen wir z. B. eine Fehlermeldung: "Uncaught TypeError: Der Spezifizierer "three/build/three.module" war ein blanker Spezifizierer...".

Ein Weg besteht nun grundsätzlich darin, für die Beispiele aus dem Buch Three.js noch lokal zu installieren.

Der Anleitung im Buch folgend installieren wir zunächst node.js, sofern noch nicht geschehen.

Download node.js  von https://nodejs.org/en/ , dann installieren.

Falls noch nicht geschehen, müssen Sie auch noch VS Code installieren, siehe: https://code.visualstudio.com/download

Sie sind noch im Ordner MRUebung2WS26

Jetzt

```
node -v
```

aufrufen, um zu verifizieren, dass node richtig installiert ist. Dann

```
npm i three@0.124.0
```

aufrufen, um Three.js zu installieren. Es sollte eine Meldung kommen: "added 1 package in ...". Außerdem gibt es einen Warnhinweis, da wir eine veraltete Version verwenden. (Die aktuelle Version von Three.js ist leider nicht mit den Beispielen aus dem Buch kompatibel.)

Falls Sie schon Computergrafik gehört haben, sind Sie mit VS Code vertraut. Falls nicht müssen Sie es zunächst mal installieren https://code.visualstudio.com/download

Dann VS Code aufrufen und den Ordner "MRUebung2WS26" auswählen. Dort gibt es links oben einen Button mit zwei übereinander liegenden Rechtecken, der den Explorer öffnet.

Im Explorer von VS Code, die Datei ch7_ex6 -> Part1_Floating-Cube -> index.js öffnen.

Dort die erste Zeile in
import * as THREE from "../../node_modules/three/build/three.module.js";

ändern. Wenn Sie VS Code gerade installiert haben sollten, müssen Sie noch die LiveServerExtension installieren. Das geht über den Button mit den vier Karos links in der Mitte. (Live Server Version 5.7.9 von Ritwick Dey)

Jetzt können wir -wie evtl. schon aus Computergrafik bekannt- in VS Code mit der rechten Mousetaste bei der Datei "index.html" im gleichen Verzeichnis "Open with LiveServer" auswählen, so dass die Anwendung startet. Allerdings sieht man nur den Text "Immersive AR with Three.js". Unser lokaler Webserver unterstützt den AR-Modus ja leider nicht. Aber immerhin sehen wir in der Konsole keine Fehlermeldung mehr.

AR-Anwendungen können wir aber auf unserem Smartphone starten. Dazu müssen Sie komplett über einen Web-Server abrufbar sein, also in unserem Fall GitHub Pages. Allerdings klappt das so auch noch nicht, da wir unsere Änderungen ja noch nicht nach Github gepusht haben...

Ist es überhaupt eine gute Idee, Three.js zu unserem Repo hinzuzufügen ? Three.js gibt es ja ohnehin "im Web", also kann es auch von dort geladen werden.

Deshalb müssen wir als erstes dafür sorgen, dass die "node_modules" nicht zu unserem Repo hinzugefügt werden, obwohl sie sich in unserem Verzeichnisbaum befinden.

Dazu müssen wir eine Datei mit dem Namen ".gitignore" im Rootverzeichnis unseres Repos anlegen mit dem Inhalt "node_modules/". Das geht z. B. durch:

```
cd MRUebung2WS26

echo node_modules/  > .gitignore
```

Außerdem müssern wir Three.js jetzt für die Benutzung auf dem Webserver installieren.

Laut https://threejs.org/docs/index.html#manual/en/introduction/Installation  gibt es dafür zwei Optionen, wir wählen Option 2

In index.html müssen wir eine "import map" hinzufügen, konkret im Bereich ```<head> </head>``` wieder die ältere Version:

```
<script type="importmap">
    {
        "imports": {
               "three": "https://cdn.jsdelivr.net/npm/three@0.124.0/build/three.module.js",
               "three/addons/": "https://cdn.jsdelivr.net/npm/three@0.124.0/examples/jsm/"
        }
    }
</script>
```

In index.js steht in der ersten Zeile jetzt:
import * as THREE from 'three';

Wenn wir index.html mit dem Live Server starten, gibt es jetzt keine Fehlermeldung mehr. Wenn bei Ihnen Chrome der Standard Browser ist, startet jetzt sogar der Emulator, wenn Sie z. B. Firefox als Standard Browser verwenden wohl nicht.
(Wir benötigen für die Ausführung die lokale Installation von three.js jetzt in jedem Fall nicht mehr.)

Es ist Zeit, das ganze zu pushen, also

```
git add .

git commit -m "Three-Installation"

git push origin main
```

Rufen wir in Crome nun wieder:

https://xxxuser.github.io/MRUebung2WS26/ch7_ex6/Part1_Floating-Cube/

auf gibt es keinen Fehler, Three.js wird offensichtlich gefunden. (Die Anzeige mit den Emulatoren geht bei mir aber nicht.)

Rufen wir die URL auf dem Smartphone auf (bei mir im WebXR Viewer auf meinem iPhone), sehe ich nun ebanfalls den Enter XR-Button.

Nach Betätigen werde ich nach den Kamera-Berechtigungen gefragt, dann kann ich mich drehen. Ein blauer Würfel erscheint direkt über mir. Deshalb ist es eine gute Idee aufzustehen und etwas zurückzutreten, um den Würfel im Blickfeld zu haben...

Es kann sein, dass die Änderung nicht über Pages veröffentlicht wird, da sich der "Workflow" aufgehängt hat. Das kann im Menupunkt "Actions" anschauen. Ggf. dann den Build abbrechen, indem man auf der Seite "Pages" beim Branch kurz "None" festlegt und dann hinterher wieder "main", um einen neuen Build zu starten.

Rekapitulieren wir:
a) Die Beispiele aus dem Lehrbuch benötigen Three.js, um zu funktionieren.
b) Web-Anwendungen kann man grundsätzlich mit dem Live-Server komfortabel debuggen. Eine lokale Three.js-Installation ist für Debugging-Zwecke nützlich. Leider unterstützt der Web-Server von Live-Server aber WebXR nur sehr eingeschränkt.
c) Deshalb benötigen wir ein Gerät, das AR unterstützt. Um auf dem Smartphone die AR-Anwendung zu sehen, müssen wir sie über einen Web-Server ausliefern. Dazu können wir Pages verwenden. Dabei ist die lokale Three.js-Installation dann überflüssig.

Andere Beispiele anschauen:

Die beiden Änderungen zur Installation von Three auch in Part2_Hit-Test vornehmen. Dann das Ganze pushen.

```
git add .

git commit -m "Three-Installation in weiterem Beispiel"

git push origin main
```

Eine gute Idee ist, im Browser auf dem Gerät Bookmarks zu setzen, da die Beispiele aus dem Buch nur über ihre Links angesprochen werden, die doch sehr kryptisch sind.

Das zweite Beispiel ermöglicht auf einem Android-Smartphone in Chrome per Klick Zylinder auf der Bodenebene zu platzieren. Im MRViewer auf meinem iPhone geht das leider nicht. Auf der Quest würde es auch gehen.

## 2. Schritt: Beispiele zu THREE aus dem Buch genauer anschauen

Die Beispiele bis einschließlich Kapitel 6 haben wir uns in der Lehrveranstaltung Computergrafik angeschaut bzw. werden das noch tun, wenn Sie Computergrafik parallel hören.

Die Datei index.html zum siebten Kapitel: Part1_Floating-Cube ruft im wesentlichen nur index.js auf, das wir uns nun genauer anschauen. Während bei den WebXR-Beispielen Camera und Scene aus dortigen Utiliy-Dateien stammten, werden Szene und Kamera nun über die THREE-Bibliothek generiert. WIr sehen hier auch die Zeile, wo der Würfel der Szene hinzugefügt wird. Der WebGLRenderer von THREE besitzt ein domElement, das wir zum Body des HTML-Dokuments hinzufügen können.

Die init()-Funktion kreiert hier einen Button per HTML-Code, eine eigene Klasse gibt es hier nicht, es wird aber wieder ein Callback "onRequestSession" im Button angelegt, der sehr ähnlich zu dem von den WebXR-Beispielen ist. Auch die Funktion onSessionStarted ähnelt der von den WebXR-Beispielen stark. Ein kleinerer beachtenswerter Unterschied ist der Aufruf "renderer.setAnimationLoop()", indirekt aufgerufen über animate() in onSessionStarted(). Dieser Mechanismus erspart uns das explizite Aufrufen von requestAnimationFrame() im  render-Callback.

Wenn wir uns die Funktion render(time) anschauen, sehen wir, dass der Würfel zeitabhängig vertikal verschoben wird. Wenn wir uns das Beispiel auf einem Gerät (Quest oder Smartphone) starten, müssen wir uns evtl. etwas umgucken, um den sich bewegenden Würfel zu finden.

Im Beispiel Part2_Hit-Test des Buchs kommt die Funktion "onSelect()" hinzu. Diese fügt der Szene jeweils ein Objekt mit der Form einer "CylinderBufferGeometry" hinzu. Dazu muss auf die Select-Ereignisse mit Hilfe eines EventListeners reagiert werden können:
controller.addEventListener('select', onSelect);

Die Objekte werden mit der Transformationsmatrix "reticle.matrix" positioniert, doch wo kommt die her ?

Ein so genanntes Recticle weist die Benutzenden darauf hin, wo aktuell ein Objekt erzeugt werden könnte. Ein Recticle ist eine Art Ring, der auf erkannten Flächen liegen soll.

In der render-Funktion wird mit "session.requestHitTestSource({space: referenceSpace})" anhand eines Strahls Schnitte mit der physikalischen Umgebung gesucht. Werden welche gefunden wird im zweiten Teil der Funktion das Recticle auf die Repräsentation des physikalischen Objekts (zum Beispiel Ebene) "abgelegt". Da ist dann auch die oben genannte Matrix definiert.

Wenn Sie bereits über Erfahrungen mit Three verfügen, können Sie an diesem Beispiel weitere Änderungen vornehmen, z. B. Objekte ergänzen, Lichtquellen, Schattenwurf, usw. usf.  Die gesamte Funktionalität, die durch Three hinzukommt findet sich in loadScene() und zum kleinen Teil noch in render().

Wenn Sie später Ihren Kürteil mit THREE.js anfertigen wollen, haben Sie jetzt eigentlich die wesentlichen Grundlagen  kennen gelernt. Insbesondere, wenn Sie schon Computergrafik gehört haben, sollten Sie nun in der Lage sein, nun mit den Möglichkeiten von THREE.js Ihr Ziel zu erreichen.

Es gibt aber noch eine weitere sehr interessante Bibliothek: A-Frame.
