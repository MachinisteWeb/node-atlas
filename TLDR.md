

**Vous êtes français ? Le document [derrière ce lien](https://github.com/NodeAtlas/node-atlas) vous sera peut-être plus agréable.**

> *NodeAtlas* is a server-side MVC(2) web framework that lets you create scalable websites, compliant with the W3C and with SEO best practices. It lets you run localizable and indexable pages, or create HTML mockups with views only. By activating the controllers, you can develop powerful data-oriented and component-oriented, or service-oriented, web applications with modern, real-time features!

[![Donate](https://img.shields.io/badge/don-%3C3-ddddff.svg)](https://www.paypal.me/BrunoLesieur/5) [![Package npm](https://badge.fury.io/js/node-atlas.svg)](https://www.npmjs.com/package/node-atlas) [![Node.js](https://img.shields.io/badge/nodejs-%5E20.19%20%7C%7C%20%5E22.13%20%7C%7C%20%3E%3D24-brightgreen.svg)](https://nodejs.org/en/) [![Chat for Help](https://img.shields.io/badge/gitter-join%20chat%20%E2%86%92-brightgreen.svg)](https://gitter.im/NodeAtlas/Help)



## NodeAtlas is: ##

- The entry point for front-end developers into the world of [Node.js](https://nodejs.org/en/).
- All JavaScript; for beginners coming from the PHP (Laravel) / Ruby (Rails) / Python (Django) / .NET / Java worlds, or for JS experts.
- Evolvability, with:
   - views without worrying about controllers,
   - progressive mastery of controllers and anchor points,
   - internationalization (i18n) and fast localization (l10n),
   - the power of Express (web server) and Socket.IO (real-time client-server exchange), preconfigured, simple and adjustable,
   - built-in EJS, Pug, Less and Stylus preprocessors, ready to use,
   - internal tools for serverless HTML generation or for bundling, minification, obfuscation and optimization of CSS and JS,
   - adaptable client and server parts for isomorphism and server-side rendering with tools of your choice, such as Vue or React,
   - and also server-side DOM manipulation, server debugging in the browser, and HTTPS that is easy to set up.
- A combination of NodeAtlas instances for service-oriented architectures, such as using them as a REST API,
- All npm modules, Express/Socket.IO middleware, and usable plugins (sessions, SQL/NoSQL databases, load balancing, proxy, hot reload).
- [A step-by-step French and international guide](https://node-atlas.js.org/english/), with community support on Gitter (Chat) [EN](https://app.gitter.im/#/room/#NodeAtlas_Help:gitter.im)/[FR](https://app.gitter.im/#/room/#NodeAtlas_Aide:gitter.im).
- Web and JavaScript enthusiasts &lt;3!
- And maybe you, soon?



## NodeAtlas Official Website ##

> **[For complete documentation, you can visit the official NodeAtlas website](https://node-atlas.js.org/english/)** ([Mirror README here](https://github.com/MachinisteWeb/node-atlas/blob/gh-pages/README.en.md)).

- [README for v1.x](https://github.com/MachinisteWeb/node-atlas/blob/gh-pages/v1.x/README.en.md).

- [v1.x -> v2.x see CHANGELOG](https://github.com/NodeAtlas/node-atlas/blob/master/CHANGELOG.md).
- [v2.x -> v3.x see CHANGELOG](https://github.com/NodeAtlas/node-atlas/blob/master/CHANGELOG.md).

### Website examples ###

- [All examples provided by the NodeAtlas community on GitHub](https://github.com/NodeAtlas/).



## Quick Start ##

Install

```js
npm install -g node-atlas
```

then try a standard NodeAtlas website with the help of the `README.md`

```js
node-atlas --create hello-world
```

or try a Vue + NodeAtlas website with server-side rendering, with the help of the `README.md`

```js
node-atlas --create hello-vue
```



## Usage explanation ##

### Step 1 - Install ###

*NodeAtlas* runs on Node.js `^20.19.0`, `^22.13.0` or `>=24`: the 20 branch from 20.19.0, the 22 branch from 22.13.0, and Node.js 24 or later.

Install *NodeAtlas* with one of the two following methods:

- `npm install node-atlas` recommended for use as an API.
- `npm install -g node-atlas` recommended for command-line use.



### Step 2 - Configure ###

Create a `webconfig.json` file and its dependency files to configure your website.

**website.json** example for development:

```js
{
    "languageCode": "en-gb",                /* Set the main language. */
    "pageNotFound": "/page-404/",           /* Assign a view dedicated to the 404 page. */
    "view": "common.htm",                   /* Assign the global layout to the views. */
    "variation": "common.json",             /* Assign the common variation files for localization. */
    "controller": "common.js",              /* Assign the controller functions called on all pages. */
    "post": false,                          /* By default, prevent POST requests on pages. */
    "bundles": "bundles.json",              /* Set the CSS and JS files concatenated together and minified into an external file. */
    "htmlGenerationBeforeResponse": true,   /* Generate the page currently displayed in the `serverless` directory. */
    "cssBundlingBeforeResponse": true,      /* Minify CSS into `.min` files before sending the page back. */
    "jsBundlingBeforeResponse": true,       /* Obfuscate JS into `.min` files before sending the page back. */
    "enableLess": true,                     /* Use Less files with `.map` files for the development phase. */
    "routes": "route.json"                  /* Set all URLs provided by the site in an external file. */
}
```

**website.prod.json** example for production:

```js
{
    "httpPort": 7777,                       /* Set the real HTTP port for the application if port 80 is already being listened on. */
    "urlPort": 80,                          /* Set the access port for the application from the internet (proxy). */
    "httpSecure": "security/server",        /* Set the directory where the `server.key` and `server.crt` files are found for HTTPS. */
    "urlHostname": "www.my-website.com",    /* Set the hostname for the application on the internet. */
    "urlRelativeSubPath": "example",        /* Set an execution subdirectory for the application URL. For example: `https://www.my-website.com/example/`. */
    "languageCode": "en-gb",
    "pageNotFound": "/page-404/",
    "view": "common.htm",
    "variation": "common.json",
    "controller": "common.js",
    "post": false,
    "routes": "route.json"
}
```

**routes.json** example:

```js
{
    "home": {                               /* Set a key to use as a reference for handling defined parameters or URL parameters in the code. */
        "url": "/",                         /* Set the URL used to access the page behind this route. */
        "output": "home.html",              /* Set the path used to save the render as a static HTML file. */
        "view": "home.htm",                 /* Assign a view used to present the information. */
        "variation": "home.json",           /* Assign a specific variation used to localize the page. */
        "controller": "home.js"             /* Assign a specific controller used for the home page (display the latest articles, the number of subscribers, etc.). */
    },
    "presentation": {
        "url": "/presentation/",
        "output": "presentation.html",
        "view": "default.htm",              /* Same view used with... */
        "variation": "presentation.json"    /* ...a different variation to generate different page content (see `error`). */
    },
    "members": {
        "url": "/members/",
        "output": "members.html",
        "view": "members.htm",
        "variation": "members.json",
        "controller": "members.js"
    },
    "memberV2": {                           /* A new render version for the `member` pages. */
        "url": "/members/:member/",         /* The `:member` part represents the member currently requested... */
        "output": "members/bob.html",       /* ...and a fake user is used for a static render in the generated files directory. */
        "view": "member.htm",
        "variation": "member.json",
        "controller": "member.js"
    },
    "member": {                             /* The old version of the `memberV2` pages... */
        "url": "/members-profile/:member/", /* ...with an old route... */
        "redirect": "/members/:member/",    /* ...kept to redirect to the new page... */
        "statusCode": 301                   /* ...permanently. */
    },
    "contact-us": {
        "url": "/contact-us/",
        "output": "contact-us.html",
        "view": "contact-us.htm",
        "variation": "contact-us.json",
        "controller": "contact-us.js",
        "post": true                        /* Allow access to the page via a POST request to send an email with a form. */
    },
    "home-fr-fr": {
        "url": "/francais/",
        "output": "francais/bienvenue.html",
        "view": "home.htm",
        "variation": "home.json",
        "controller": "home.js",
        "languageCode": "fr-fr"             /* A language code specific to this page. */
    },
    "presentation-fr-fr": {
        "url": "/francais/presentation/",
        "output": "francais/presentation.html",
        "view": "default.htm",
        "variation": "presentation.json",
        "languageCode": "fr-fr"
    },
    "members-fr-fr": {
        "url": "/francais/membres/",
        "output": "francais/members.html",
        "view": "members.htm",
        "variation": "members.json",
        "controller": "members.js",
        "languageCode": "fr-fr"
    },
    "memberV2-fr-fr": {
        "url": "/francais/membres/:member/",
        "output": "francais/members/bob.html",
        "view": "member.htm",
        "variation": "member.json",
        "controller": "member.js",
        "languageCode": "fr-fr"
    },
    "member-fr-fr": {
        "url": "/profile-de-membres/:member/",
        "redirect": "/membres/:member/",
        "statusCode": 301
    },
    "contact-us-fr-fr": {
        "url": "/francais/contactez-nous/",
        "output": "francais/contactez-nous.html",
        "view": "contact-us.htm",
        "variation": "contact-us.json",
        "languageCode": "fr-fr",
        "controller": "contact-us.js",
        "post": true
    },
    "error-fr-fr": {
        "url": "/francais/*",               /* All pages beginning with `/francais/` for the French error page. */
        "output": "francais/page-404.html",
        "view": "default.htm",              /* View shared by different routes (see `presentation`). */
        "variation": "page-404.json",
        "languageCode": "fr-fr",
        "statusCode": 404                   /* An appropriate 404 status for error pages. */
    },
    "error": {
        "url": "/page-404/",                /* Default error page defined with `pageNotFound`. */
        "output": "page-404.html",
        "view": "default.htm",
        "variation": "page-404.json",
        "statusCode": 404
    }
}
```

other files...



### Step 3 - Create ###

Create files to develop your website!

*NodeAtlas* default directory structure:

```
my-website/
├─ node_modules/             ⤆ All Node.js modules for your application.
│  └─ node-atlas/
│     ┊┉
│
├─ assets/                   ⤆ All public files can be accessed over HTTP(s) without a specific route defined.
│  ├─ javascripts/
│  │  ┊┉
│  │
│  ├─ stylesheets/
│  │  ┊┉
│  │
│  ├─ media/
│  │  ┊┉
│  │
│  ┊┉
│
├─ views/                    ⤆ The view part, with each type of view for rendering.
│  ├─ common.htm
│  ├─ home.htm
│  ├─ default.htm
│  ┊┉
│  └─ partials/              ⤆ All reusable views.
│     ├─ header.htm
│     ├─ footer.htm
│     ┊┉
│
├─ variations/               ⤆ All files for content filling, with `en-gb` by default…
│  ├─ common.json
│  ├─ home.json
│  ┊┉
│  │
│  └─ fr-fr/                 ⤆ …and `fr-fr` as well.
│     ├─ common.json
│     ├─ home.json
│     ┊┉
│
├─ controllers/              ⤆ The controller part, for manipulating the view, the variation and the models with databases or URL parameters.
│  ├─ common.js
│  ├─ home.js
│  ┊┉
│  ├─ modules/               ⤆ All internal modules.
│     ├─ form-contact-us.js
│     ┊┉
│
├─ models/                   ⤆ The model part, with model files used by the controllers to fill the views.
│  ┊┉
│
├─ serverless/               ⤆ All generated HTML mockups, usable by back-ends with something other than Node.js.
│  ┊┉
│
├─ server.js                 ⤆ File used to run and configure NodeAtlas for use as an API.
├─ webconfig.json            ⤆ File used to run the website on localhost for development.
├─ webconfig.prod.json       ⤆ File used to run the website on the internet for production.
├─ routes.json               ⤆ File used by `webconfig.json` and "webconfig.prod.json" to define the routes.
┊┉
├─ webconfig.prod.en-gb.json ⤆ Example file used to run only the `en-gb` routes on one port…
├─ routes.en-gb.json         ⤆ …with the English route file…
├─ webconfig.prod.fr-fr.json ⤆ …and run the `fr-fr` routes on another port…
├─ routes.fr-fr.json         ⤆ …with the French route file.
┊┉
```

### Step 4 - Run! ###

Run *NodeAtlas* from the `my-website` directory in your development environment:

- with a `server.js` file:

```
node server.js
```

- with the CLI:

```
node-atlas
```

- to generate the assets:

```
node-atlas --generate
```

Run *NodeAtlas* in your production environment:

- as standard:

```
node-atlas --path /var/www/my-website/ --webconfig webconfig.prod.json
```

- with *Forever*:

```
forever start /usr/local/lib/node_modules/node-atlas/ --path /var/www/my-website/ --webconfig webconfig.prod.json
```





## Documentation ##

### About NodeAtlas ##

- [Complete and detailed website](https://node-atlas.js.org/english/)
- [For maintaining and developing node-atlas.js](https://node-atlas.js.org/doc/node-atlas/)
- [Discuss on the chat or ask for help with NodeAtlas](https://gitter.im/NodeAtlas/Help)





## NodeAtlas vs Others ##

|               | Type                               | Top Features                            | Suitable For                                       | Node module package | Extensions                                        | Data sources                                                                                                | Main language |
|---------------|------------------------------------|-----------------------------------------|----------------------------------------------------|-------------------|---------------------------------------------------|-------------------------------------------------------------------------------------------------------------|-----------------------|
| **NodeAtlas** | Web **MVC(2)** framework           | Simplicity, **Evolvability**, Modularity | **Websites**, Web apps, REST APIs, **Mockups** | Yes               | **Atlas plugin**, npm module, Express middleware  | **Built-in**: In-memory, file (JSON), REST. With **external npm module**: NoSQL (MongoDB...), SQL (MySQL...) | **French**            |
| Express       | HTTP server library                | HTTP routing, middleware                | Simple web apps                                    | Yes               | Express middleware                                |                                                                                                             | English               |
| Hapi          | HTTP server framework              | Modularity, security                    | Web apps, APIs                                     | Yes               | Hapi Plugins                                      |                                                                                                             | English               |
| Sails         | Web MVC framework                  | Rails familiarity, MVC                  | Web apps, APIs                                     | Yes               |                                                   | In-memory, File, PostgreSQL, MySQL, MongoDB                                                                 | English               |
| Restify       | REST HTTP library                  | Simplicity, REST routing                | Simple REST APIs                                   | Yes               |                                                   |                                                                                                             | English               |
| LoopBack      | API framework                      | Enterprise connectivity                 | Web apps, APIs                                     | Yes               |                                                   | In-memory/file, SQL NoSQL, ATG, Email, REST, SOAP                                                           | English               |
| Meteor        | Full-stack JavaScript app platform | Front-end and back-end framework         | Web apps                                           | No                | Meteor package and repository, npm module         | MongoDB, MySQL and PostgreSQL via 3rd-party Meteor packages                                                 | English               |
