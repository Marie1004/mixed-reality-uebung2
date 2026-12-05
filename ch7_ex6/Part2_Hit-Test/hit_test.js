import * as THREE from 'three';

/*
Wenn Sie bereits ueber Erfahrungen mit Three verfuegen,
können Sie an diesem Beispiel weitere Aenderungen vornehmen,
z. B. Objekte ergaenzen, Lichtquellen, Schattenwurf, usw. usf.

Die gesamte Funktionalitaet, die durch Three hinzukommt findet sich in loadScene() und
zum kleinen Teil noch in render().
*/


// global scene values
var btn, gl, glCanvas, camera, scene, renderer;
var controller, reticle;

// global xr value
var xrSession = null;
var xrViewerPose;
var hitTestSource = null;
var hitTestSourceRequested = false;

loadScene();

function loadScene() {
        // setup WebGL
        glCanvas = document.createElement('canvas');
        gl = glCanvas.getContext('webgl', { antialias: true });

        // setup Three.js scene
        camera = new THREE.PerspectiveCamera(
                70,
                window.innerWidth / window.innerHeight,
                0.01,
                1000
        );

        scene = new THREE.Scene();
        // add hemisphere light
        var light = new THREE.HemisphereLight(0xffffff, 0xbbbbff, 1);
        light.position.set(0.5, 1, 0.25);
        scene.add(light);


        // setup Three.js WebGL renderer
        renderer = new THREE.WebGLRenderer({
                canvas: glCanvas,
                context: gl
        });
        renderer.setPixelRatio(window.devicePixelRatio);
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.xr.enabled = true;
        document.body.appendChild(renderer.domElement);

        var geometry = new THREE.CylinderBufferGeometry(0.1, 0.1, 0.2, 32).translate(0, 0.1, 0);

        // controller click event listener
        /*
        Im Beispiel Part2_Hit-Test des Buchs kommt die Funktion "onSelect()" hinzu.
        Diese fuegt der Szene jeweils ein Objekt mit der Form einer "CylinderBufferGeometry" hinzu.
        Dazu muss auf die Select-Ereignisse mit Hilfe eines EventListeners reagiert werden koennen:
        
        controller.addEventListener('select', onSelect);

        Die Objekte werden mit der Transformationsmatrix "reticle.matrix" positioniert.

        Ein so genanntes Recticle weist die Benutzenden darauf hin, wo aktuell ein Objekt erzeugt werden koennte.
        Ein Recticle ist eine Art Ring, der auf erkannten Flaechen liegen soll.
        */
        function onSelect() {
                console.log("on select fired...");
                var material = new THREE.MeshPhongMaterial({ color: 0xffffff * Math.random() });
                var mesh = new THREE.Mesh(geometry, material);
                mesh.applyMatrix4(reticle.matrix); // THIS IS A KEY FUNCTION
                mesh.scale.y = Math.random() * 2 + 1; // double value of random number then add 1 for height, why?
                scene.add(mesh);
        }

        // get controller WebXR Device API through Three.js
        controller = renderer.xr.getController(0);
        controller.addEventListener('select', onSelect);
        scene.add(controller);

        // reticle and reticle properties
        reticle = new THREE.Mesh(
                new THREE.RingBufferGeometry(0.15, 0.2, 32).rotateX(-Math.PI / 2),
                new THREE.MeshBasicMaterial({ color: "#00FF00" })
        );

        reticle.matrixAutoUpdate = false;
        reticle.visible = false;
        scene.add(reticle);

        // begin xr query
        navigator.xr.isSessionSupported('immersive-ar')
                .then((supported) => {
                        if (supported) {
                                btn = document.createElement("button");
                                btn.addEventListener('click', onRequestSession);
                                btn.innerHTML = "Enter XR";
                                var header = document.querySelector("header");
                                header.appendChild(btn);
                        }
                        else {
                                navigator.xr.isSessionSupported('inline')
                                        .then((supported) => {
                                                if (supported) {
                                                        console.log('inline session supported')
                                                }
                                                else { console.log('inline not supported') };
                                        })
                        }
                })
                .catch((reason) => {
                        console.log('WebXR not supported: ' + reason);
                });
}

// request immersive-ar session with hit-test
function onRequestSession() {
        console.log("requesting session");
        navigator.xr.requestSession('immersive-ar', { requiredFeatures: ['hit-test'], optionalFeatures: ['local-floor'] })
                .then(onSessionStarted)
                .catch((reason) => {
                        console.log('request disabled: ' + reason);
                });
}

function onSessionStarted(session) {
        console.log('starting session');
        btn.removeEventListener('click', onRequestSession);
        btn.addEventListener('click', endXRSession);
        btn.innerHTML = "STOP AR";
        xrSession = session;
        xrSession.addEventListener("end", endXRSession);
        setupWebGLLayer()
                .then(() => {
                        renderer.xr.setReferenceSpaceType('local');
                        renderer.xr.setSession(xrSession);
                        animate();
                })
}

function setupWebGLLayer() {
        return gl.makeXRCompatible().then(() => {
                xrSession.updateRenderState({ baseLayer: new XRWebGLLayer(xrSession, gl) });
        });
}

function animate() {
        renderer.setAnimationLoop(render);
}

/*
In der render-Funktion wird mit "session.requestHitTestSource({space: referenceSpace})"
anhand eines Strahls Schnitte mit der physikalischen Umgebung gesucht.
Werden welche gefunden wird im zweiten Teil der Funktion das Recticle
auf die Repräsentation des physikalischen Objekts (zum Beispiel Ebene) "abgelegt".
Da ist dann auch die oben genannte Matrix definiert.
*/
function render(time, frame) {
        if (frame) {
                var referenceSpace = renderer.xr.getReferenceSpace('local');
                var session = frame.session;
                xrViewerPose = frame.getViewerPose(referenceSpace);
                if (hitTestSourceRequested === false) {
                        session.requestReferenceSpace("viewer").then((referenceSpace) => {
                                session.requestHitTestSource({ space: referenceSpace })
                                        .then((source) => {
                                                hitTestSource = source;
                                        })
                        });

                        session.addEventListener("end", () => {
                                hitTestSourceRequested = false;
                                hitTestSource = null;
                        });
                }

                if (hitTestSource) {
                        var hitTestResults = frame.getHitTestResults(hitTestSource);

                        if (hitTestResults.length > 0) {
                                var hit = hitTestResults[0];
                                reticle.visible = true;
                                reticle.matrix.fromArray(hit.getPose(referenceSpace).transform.matrix);
                        } else {
                                reticle.visible = false;
                        }
                }
        }

        renderer.render(scene, camera);
}

function endXRSession() {
        if (xrSession) {
                xrSession.end()
                        .then(() => {
                                xrSession.ended = true;
                                onSessionEnd();
                        })
                        .catch((reason) => {
                                console.log('session not ended because ' + reason);
                                onSessionEnd();
                        })
        }
        else { onSessionEnd(); }
}

function onSessionEnd() {
        xrSession = null;
        console.log('session ended');
        btn.innerHTML = "START AR";
        btn.removeEventListener('click', endXRSession);
        btn.addEventListener('click', onRequestSession);
        window.requestAnimationFrame(render);
}