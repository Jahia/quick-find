Quick Find is a Spotlight-style search modal for [Jahia CMS](https://www.jahia.com/). Editors use it to find and open any content, page, media, feature or URL from the authoring interface.

Open it with **⌘K** (macOS) or **Ctrl+K** (Windows/Linux) and start typing. Results appear as you type, grouped in sections, each fed by its own search provider.

## Main features

- **Keyboard first**: open the modal, move through the results, open or edit the selected one, all from the keyboard.
- **Direct URL match**: paste a URL or a path, and Quick Find resolves it to the matching content through vanity URLs and JCR paths.
- **Sites**: switch jContent to another site that you can open.
- **Features**: reach administration routes, jContent apps and jExperience menu items.
- **Media**: find images, videos and documents, with a thumbnail when one is available.
- **Pages and content**: search pages, main resources and documents with Augmented Search when the site has a search index, and with JCR queries otherwise.
- **Configurable**: one OSGi configuration file enables each section and sets its number of results, the search delay and the minimum number of characters.
- **Languages**: the interface is available in English, French and German.

## Requirements

- Jahia 8.2.2.0 or later.
- jcontent 3.8.1 or later.
- graphql-dxm-provider 3.6.0 or later.

Jahia 8.2.2.x bundles graphql-dxm-provider 3.4.0. Upgrade it from the Jahia Store before you install Quick Find.

## License

The module is licensed under the [MIT License](https://github.com/Jahia/quick-find/blob/feat/store-data/LICENSE).
