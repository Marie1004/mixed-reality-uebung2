## 3. Schritt: Verwendung von A-Frame

A-Frame setzt auf THREE.js auf, so dass Sie aus A-Frame heraus THREE.js-Programmcode aufrufen können, in vielen Beispielen kommen Sie aber auch komplett ohne THREE.js-Code aus und können mit sehr wenig Code sehr komfortabel sehr mächtige WebXR-Anwendungen generieren.

Mich persönlich hat folgendes Beispiel für A-Frame eingenommen:

https://aframe.io/examples/showcase/modelviewer/

Starten Sie es am besten zunächst im Web-Browser auf dem PC, dann auf einem Smartphone und dann auf der Meta Quest. Sie sehen jeweils ein animiertes Triceratops.

Im Web-Browser auf dem PC sehen Sie oben noch einen Button "VIEW SOURCE". Sie sehen dann im Head des HTML-Dokuments eine Reihe von Scripts, die referenziert werden, u. a. auch "aframe.min.js", in dem die Funktionalität von A-Frame implementiert ist.

In der Deklaration des Bodys sehen Sie einen äußeren Block mit dem Tag "a-scene" darin einen Block "a-assets" und darin wiederum lediglich vier Einträge. Das ist schon alles, was erforderlich ist!

Der ganze Boilerplate-Code, der bisher nötig war, um z. B. Szenen, Kameras, GL-Context anzulegen oder auch Buttons, um im VR- oder AR-Modus starten zu können, ist nun nicht mehr erforderlich.

Die Szene besitzt einen Model-Viewer, der als Parameter das Triceratops-Modell bekommt, sowie eine Asset-Liste mit dem Recticle, das wir schon von letzten Beispiel kennen, dem Triceratops-Modell selbst, sowie einen Messagetext, hinter dem sich die 2D-GUI versteckt. message.html können Sie sich, wenn Sie wollen, ebenfalls anschauen.

A-Frame bietet auch noch einen Inspector an, der sich ebenfalls per Button rechts oben starten lässt. Sie können dann links durch die Szenenhierarchie navigieren.

(In einigen Beispielen wird auf Glitch verwiesen, das funktioniert leider nicht mehr.)

Was steckt also hinter A-Frame ? Das können Sie am besten in der Doku und in den Tutorials zu A-Frame selbst herausfinden, ich will an dieser Stelle nur ein paar allgemeine Anmerkungen machen.

A-Frame ist ein Entity-Component-System (ECS). ECS sind zurzeit in der Grafikentwicklung stark im Trend. ECS versprechen u. a. eine höhere Performanz, da bei der Verwendung eines ECS in der Regel auf die Organisation der Daten geachtet wird. Dies nennt man dann oft auch "Data-driven programming". Ziel ist, graphische Daten so kompakt zu speichern, dass die immer gleichen Operationen auf möglichst gleichartigen Daten ausgeführt werden können und Fallunterscheidungen vermieden werden können. Das kommt der Verwendung von GPUs entgegen. Außerdem können so mehr Daten in effizienten Caches der CPU gehalten werden, was die Laufzeit von Programmen deutlich verbessern kann.

Bei A-Frame fällt aber am meisten der Deklarative Ansatz ins Auge, der quasi HTML in den virtuellen Raum erweitert. Deklarative Programmierung konzentriert sich ja auf das "Was" und nicht auf das "Wie". Das "Wie" kann man dann aber natürlich ergänzen, in A-Frame konkret mit der "registerComponent" oder "registerPrimitive"-Methode. Auf diese Weise werden Funktionalitäten zu A-Frame hinzugefügt. Die bestehenden Items kann man oft durch Parameter konfigurieren, man könnte z. B. festlegen, welcher Referencespace in WebXR verwendet werden soll, wenn man mit den Default-Einstellungen von A-Frame nicht zufrieden ist.

Zuletzt können wir uns das Beispiel aus dem Lehrbuch zu A-Frame anschauen. Wenn Sie in VS Code noch das Projekt MRUebung2  offen haben, können Sie in ch8_Ex7_Parts_1_2 die Datei index.html mit dem Live Server öffnen. Sie sehen einen simplen Raum mit einem Würfel, der mit einer Mauertextur versehen ist.

Wenn wir uns den Code in index.html anschauen, sehen wir zunächst, dass es im Gegensatz zu vorher hier kein index.js mehr gibt. Wir sehen statt dessen eine A-Frame scene mit drei Entities. Darunter sehen wir dann aber doch ein Script, in dem eine Textur geladen wird. Das könnte man sicher mit registerComponent eleganter machen, hier sehen wir aber ganz schön das Zusammenspiel von A-Frame und Three.js. Die Szenenbeschreibung von A-Frame befindet sich nämlich im DOM des HTML-Dokuments. Die Entity a-box hat die id "cubrick". So kann im Script dann über document.querySelector auf den Würfel zugegriffen werden und dort dann die eingelesene Textur appliziert werden.

Sie können gerne noch die weiteren Besipiele aus dem Lehrbuch anschauen, am besten auf der Meta Quest. Man kann dabei in Kapitel 9 sehen, wie einfach z. B. eine Physics-Bibliothek integriert werden kann. Da man in Javascript ja Objekten beliebige Eigenschaften hinzufügen kann, kann man hier die geometrischen Objekte (Meshes) um Einstellungen für die Physiksimulation erweitern. Da man sich um die Eventloop selbst nicht zu kümmern braucht, ist die Simulation dann aktiv, wenn man "Physics" der Szene als Parameter hinzufügt.

Ein gutes Lehrbuch zu A-Frame ist mir bisher noch nicht bekannt. So schlage ich vor, dass Sie am besten ab jetzt die Tutorials von A-Frame ausgehend von https://aframe.io/examples/showcase/helloworld/ selbst erkunden und die gute Doku dazu lesen.

Als letzte Aufgabe sollen Sie nun bitte selbstständig eine A-Frame-Szene entwickeln, die mindestens fünf Objekte enthält, dabei mindestens eines eingelesen wird und eines texturiert ist, mindestens eine Lichtquelle soll in der Szene existieren und Schattenwurf generieren. Dies sollte insgesamt nicht so schwierig sein, wenn Sie die Doku zu A-Frame gelesen haben.

Sie können z.B. ein neues Repo (z. B. MRUebung3WS26) anlegen, wenn Sie Ihr Projekt auf der Quest oder einem Smartphone anschauen wollen. Dieses Projekt kann dann später auch gleich die Grundlage für Ihren Kürteil darstellen.

Dann würde ich Ihnen empfehlen zunächst wieder mit den Schritten

```
cd ..\..\mrws2026

git clone --bare https://github.com/aframevr/aframe.git

cd aframe.git

git push --mirror https://github.com/xxxuser/MRUebung3WS26.git

git clone https://github.com/xxxuser/MRUebung3WS26.git
```

vorzubereiten. Die Aufgabe können Sie dann z. B. ausgehend von

examples/boilerplate/hello-world/index.html lösen.

Dies ist der zweite Teil des Pflichtteils, den Sie bitte termingerecht in Moodle hochladen.

Beim Kürteil haben Sie die Wahl, ob Sie A-Frame verwenden wollen. Sie könnten alternativ direkt mit THREE.js entwickeln, oder ein anderes WebXR-Framework verwenden, das ich hier nicht vorgestellt habe, wie z. B. playCanvas oder Babylon.js Am Ende muss Ihre Anwendung aber im Browser laufen und WebXR verwenden.

Meta empfiehlt mittlerweile ein eigenes Framework: https://iwsdk.dev/ . Eigentlich wollte ich Ihnen aber möglichst herstellerunabhängige Frameworks vorstellen. Mit dem Immersive Web SDK habe ich auch noch keine Erfahrungen gemacht.

Bitte sprechen Sie Ihr Thema in der nächsten Übung mit mir ab.
