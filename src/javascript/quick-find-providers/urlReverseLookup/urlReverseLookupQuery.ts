import { graphql } from "gql.tada";

export const URL_REVERSE_LOOKUP_QUERY = graphql(`
  query UrlReverseLookup($url: String!, $siteKey: String!, $language: String!) {
    fuzzyUrlAndPathLookup(url: $url, siteKey: $siteKey) {
      displayName(language: $language)
      name
      path
      uuid
      workspace
      primaryNodeType {
        name
      }
    }
  }
`);
