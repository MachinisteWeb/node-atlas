# API NodeAtlas #

**Vous êtes français ? [Le document vous sera peut-être plus agréable plus bas](#version-francaise).**



### Overview ###

NodeAtlas is an npm module that itself relies on various npm modules. In order to understand how to use this module, this API documentation is available, and we will see below how to use it.

### The Module ###

NodeAtlas is an npm module (`node-atlas`) which has dependencies in order to work. [All of the dependencies used are listed here](./module-node-atlas.html/). For each module, an explanation is available. This is for example [Express](./NA_modules.external_express.html) module explanation, [Socket.IO](./NA_modules.external_socketio.html) module explanation or [EJS](./external-ejs.html) module explanation. You can see all modules in `Modules` and `Externals` section.

#### The Class ####

The `node-atlas` module provides the `NA` object.

```bash
var NA = require("node-atlas")
```

The `NA` object is a class because it is instantiable. `require("node-atlas")` loads this constructor from `index.js`. Running `index.js` does not start a server. The file that starts the CLI is `bin/node-atlas.js`.

```bash
var website = new NA(); // or `var website = NA();` // or `var website = require("node-atlas")();`
```

You will find [all of the public, private and inner functions here](./NA.html).

You can see all classes in `Classes` section.

#### Namespaces ####

The `NA` instance has several namespaces, including `NA#webconfig`, which contains every root feature of `webconfig.json`, and `NA#modules`, which contains every npm module that `NA` already depends on. You can see all namespaces in `Namespaces` section.

#### Encapsulations ####

There are several levels of accessibility for NodeAtlas attributes and objects.

**Outer Public**

These are all functions available as soon as a `new NodeAtlas()` instance is created. These are the following:

- [start()](./NA.html#start)
- [init(options)](./NA.html#init)
- [run(options)](./NA.html#run)
- [started(callback)](./NA.html#started)
- [stopped(callback)](./NA.html#stopped)
- [generated(callback)](./NA.html#generated)
- [created(callback)](./NA.html#created)

**Inner Public**

These are all functions available in [NodeAtlas Controllers Hooks](./NA_controllers%255B%255D.html).

**Outer Private**

These are all functions which are not meant to be used, but which you can redefine if you need to. The prefix used for them is `(private)` in the documentation.

**Inner Private**

These are all functions which are not accessible from outside but used in the `NA` class. The prefix used for them is `(private, inner)` in the documentation.

-----

<div id="version-francaise"></div>

## Version française ##

### Avant-propos ###

NodeAtlas est un module npm qui repose lui-même sur divers modules npm. Afin de bien comprendre comment exploiter ce module, cette documentation de l'API est à disposition, et nous allons voir ci-après comment l'utiliser.

### Le module ###

NodeAtlas est un module npm (`node-atlas`) qui a des dépendances pour fonctionner. [L'intégralité des dépendances utilisées est listée ici](./module-node-atlas.html/). Pour chaque module, une explication est disponible. Voici par exemple celle des modules [Express](./NA_modules.external_express.html), [Socket.IO](./NA_modules.external_socketio.html) ou [EJS](./external-ejs.html). Vous pourrez consulter ces modules dans les sections `Modules` et `Externals`.

#### La classe ####

Le module `node-atlas` délivre l'objet `NA`.

```bash
var NA = require("node-atlas")
```

L'objet `NA` est une classe car il est fait pour être instancié. `require("node-atlas")` charge ce constructeur depuis `index.js`. Exécuter `index.js` ne démarre pas de serveur. Le fichier qui démarre la CLI est `bin/node-atlas.js`.

```bash
var website = new NA(); // ou `var website = NA();` // ou `var website = require("node-atlas")();`
```

Vous trouverez l'[intégralité des fonctions publiques, privées et internes ici](./NA.html).

Vous pourrez consulter cette classe dans la section `Classes`.

#### Les espaces de nom ####

L'instance de `NA` possède plusieurs namespaces dont `NA#webconfig` contenant l'intégralité des fonctionnalités racine du `webconfig.json` ou encore `NA#modules` contenant l'intégralité des modules npm dont `NA` dépend déjà inclus. Vous pourrez consulter ces namespaces dans la section `Namespaces`.

#### Les encapsulations ####

Il y a plusieurs niveaux de visibilité pour les attributs et objets de NodeAtlas.

**Publique externe**

Ce sont toutes les fonctions disponibles dès la création de `new NodeAtlas()`. Ce sont les suivantes :

- [start()](./NA.html#start)
- [init(options)](./NA.html#init)
- [run(options)](./NA.html#run)
- [started(callback)](./NA.html#started)
- [stopped(callback)](./NA.html#stopped)
- [generated(callback)](./NA.html#generated)
- [created(callback)](./NA.html#created)

**Publique interne**

Ce sont toutes les fonctions disponibles dans [les points d'ancrage des contrôleurs de NodeAtlas](./NA_controllers%255B%255D.html).

**Privée externe**

Ce sont toutes les fonctions qui n'ont pas pour but d'être utilisées mais qui sont redéfinissables au besoin. Elles sont préfixées par `(private)` dans la documentation.

**Privée interne**

Ce sont toutes les fonctions qui sont inaccessibles à part dans le code source de NodeAtlas. Elles sont préfixées par `(private, inner)` dans la documentation.