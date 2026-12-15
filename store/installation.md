## Prerequisites

- Jahia 8.2.2.0 or later.
- The Jahia modules `default`, `graphql-dxm-provider`, `jcontent` and `app-shell`.
- jcontent 3.8.1 or later.
- graphql-dxm-provider 3.6.0 or later.

> [!NOTE]
> Jahia 8.2.2.x bundles graphql-dxm-provider 3.4.0. If your Jahia has older versions of jcontent or graphql-dxm-provider, upgrade them from the Jahia Store before you install Quick Find.

## Install the module

Install the module from the module management screen of Jahia Administration, or deploy its JAR.

## Upgrade from kfind

The module was named `kfind` before. An installed `kfind` does not upgrade to `quick-find`: it is a different bundle.

- Uninstall the old `kfind` module. When both modules are installed, both appear.
- Move your settings from `org.jahia.pm.modules.kfind.cfg` to `org.jahia.pm.modules.quickfind.cfg`.

## Before first use

The module works with its default settings, and needs no configuration before first use.

To change a setting, edit the OSGi configuration file `org.jahia.pm.modules.quickfind.cfg`. The Configuration section of the Details tab lists every property.

## Build from the sources

The build needs Java 17, Maven 3, Node 22 and Yarn 4.

```bash
mvn clean install       # Full build (includes Vite) → target/quick-find-*.jar
./deploy.sh             # Deploy JAR to Jahia
```

The deploy script reads `JAHIA_URL`, `JAHIA_USER` and `JAHIA_PASS` from a `.env` file, runs `mvn clean install`, then uploads the JAR to the provisioning API of Jahia. The previous version of the module is replaced automatically.
