## Keyboard shortcuts

| Action                | Key                     |
| --------------------- | ----------------------- |
| Open / close modal    | **⌘K** / **Ctrl+K**     |
| Close modal           | **Esc**                 |
| Navigate results      | **Tab** / **Shift+Tab** |
| Go to selected result | **Enter**               |
| Edit selected result  | **E**                   |

The search button of the navigation also opens the modal. It dispatches the custom DOM event `quick-find:open-search`, which can open the modal programmatically.

## Search sections

The modal shows results in up to seven sections. Each section has its own search provider, and appears according to the configuration and to what the site offers.

| Section | What it finds | When it appears |
|---|---|---|
| Direct URL Match | The nodes that match a URL or a path | The query looks like a URL |
| Sites | The sites that match the query and that the user can open in jContent | `sitesEnabled` is `true` |
| Features | Admin routes, jContent apps and jExperience menu items | `uiFeaturesEnabled` is `true` |
| Media | `jnt:file` nodes: images, videos, documents | `jcrMediaEnabled` is `true` |
| Augmented Search | Pages, main resources and documents | The site has a search index |
| JCR Pages | `jnt:page` nodes | Augmented Search is unavailable |
| JCR Main Resources | Nodes with the `jmix:mainResource` mixin | Augmented Search is unavailable |

### Direct URL Match

The query looks like a URL when it starts with `http://`, `https://` or `/`, or when it contains a domain pattern. Quick Find resolves it against the vanity URLs and the JCR paths of Jahia through a custom GraphQL endpoint. It returns one or more matching nodes if found.

### Sites

The section lists the sites that match the query and that the user can open in jContent (`jContentAccess`), as the site switcher of jContent does. The current site is shown but disabled. **Enter** switches jContent to the site, in the current language when the site has it, and in the default language of the site otherwise.

### Features

The section filters the UI registry of Jahia in memory, without a network call. Results appear as soon as the query reaches the minimum number of characters.

### Media

The section searches `jnt:file` nodes through a JCR GraphQL query. A result has a 40×40 thumbnail preview when one is available. This search runs independently of the other providers.

### Augmented Search

When the site has a search index (the `jmix:augmentedSearchIndexableSite` mixin), Quick Find queries the Elasticsearch-backed augmented-search endpoint of Jahia. The section supports server-side pagination and shows highlighted excerpts.

### JCR Pages and JCR Main Resources

These two sections are the fallback when Augmented Search is unavailable. JCR Pages queries `jnt:page` nodes through the JCR GraphQL `nodesByCriteria`. JCR Main Resources queries nodes with the `jmix:mainResource` mixin, which are full-page content items.

## Configuration

All settings are in the OSGi configuration file `org.jahia.pm.modules.quickfind.cfg`.

A `*Enabled` property takes `true` or `false`, and every other property takes a non-negative integer. Quick Find ignores a value of another form: it uses the default of that property and logs a warning that names it.

| Property                                   | Default | Description                                         |
| ------------------------------------------ | ------- | --------------------------------------------------- |
| `minSearchChars`                           | 3       | Minimum searchable characters (letters, digits, `_`) before search fires |
| `defaultDisplayedResults`                  | 5       | Initial results per section before "Show more"      |
| `augmentedFindDelayInTypingToLaunchSearch` | 300     | Debounce delay in ms (augmented search)             |
| `jcrFindDelayInTypingToLaunchSearch`       | 300     | Debounce delay in ms (JCR fallback)                 |
| `sitesEnabled`                             | true    | Show Sites section                                  |
| `sitesMaxResults`                          | 3       | Max sites displayed initially                       |
| `uiFeaturesEnabled`                        | true    | Show UI Features section                            |
| `uiFeaturesMaxResults`                     | 2       | Max features displayed initially                    |
| `jcrMediaEnabled`                          | true    | Show Media section                                  |
| `jcrMediaMaxResults`                       | 2       | Max media results initially                         |
| `jcrPagesEnabled`                          | true    | Show JCR Pages section (when augmented unavailable) |
| `jcrPagesMaxResults`                       | 4       | Max page results initially                          |
| `jcrMainResourcesEnabled`                  | true    | Show JCR Main Resources section                     |
| `jcrMainResourcesMaxResults`               | 4       | Max main resource results initially                 |
| `urlReverseLookupEnabled`                  | true    | Enable URL → node resolution                        |

The settings are injected at runtime into `window.contextJsParameters.quickFind` through a JSP.

## Languages

The interface is translated into English, French and German. The active language follows the UI language of Jahia (`window.contextJsParameters.uilang`) when the module starts. The translations use the `quick-find` i18n namespace.

## Technical overview

The module is an OSGi bundle with a React 18 and TypeScript frontend, built with Vite and Module Federation. GraphQL queries run through Apollo Client 3 against the backend of Jahia. The interface uses [@jahia/moonstone](https://github.com/Jahia/moonstone).

```text
init.ts → registerRoutes()
  ├─ register built-in providers (features, urlReverseLookup, augmented, jcr/*)
  ├─ <QuickFindModal />           (separate React root)
  │   ├─ ApolloProvider       (client from window.jahia.apolloClient)
  │   └─ <QuickFindPanel />
  │       ├─ <QuickFindHeader />  (input + clear button)
  │       └─ <ResultsSection /> instances rendered from provider outputs
  └─ <NavSearchButton />      (in jcontent's React tree)
      └─ dispatches `quick-find:open-search` custom event
```

The module registers itself through `@jahia/ui-extender` when the application starts. The modal runs in its own React root, outside the tree of jcontent. The `useSearchOrchestration` hook coordinates all providers: it checks whether Augmented Search is available, debounces the input, routes the query to the right providers and aggregates the results.

### URL reverse lookup

`urlReverseLookupProvider` is registered like the other providers, and runs only for URL-like input.

On the backend, `QuickFindQueryExtensions.urlReverseLookup(url, siteKey)` extracts the path and tries several site-scoped candidates with the `URLResolver` of Jahia: `rawPath`, `/sites/{siteKey}{path}` and `/sites/{siteKey}/home{path}`. It returns the distinct matching nodes.

### Third-party providers

Providers are declared separately and discovered through the registry. Each provider registers itself with:

```javascript
registry.add("quickFindProvider", "my-provider-key", providerDefinition)
```

> [!NOTE]
> The extension of Quick Find with providers from third-party modules has not been tested yet.

## Known issues

- The placement of the GraphQL API field may not be ideal yet: `fuzzyUrlAndPathLookup` was added at the query root.
- For the Features section, finding reliable Jahia feature and menu routes is difficult, and currently relies on guesswork.
- No reusable Java service method was found to resolve a node from a URL across both vanity and regular URL forms (`/sites/{siteKey}/...`).
- Page Builder and the preview drawer cannot be opened through stable JavaScript APIs. The implemented behaviour relies on workarounds.
- On one local instance, after the installation of the module into a long-running Jahia, the GraphQL field of the module was missing until the bundle was restarted.
