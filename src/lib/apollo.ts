import { ApolloClient, InMemoryCache, split, HttpLink } from '@apollo/client'
import { GraphQLWsLink } from '@apollo/client/link/subscriptions'
import { createClient } from 'graphql-ws'
import { getMainDefinition } from '@apollo/client/utilities'
import { nhost } from './nhost'
import { setContext } from '@apollo/client/link/context'

const httpLink = new HttpLink({
  uri: 'https://xuipbsgpgcxwmidbjijw.hasura.ap-south-1.nhost.run/v1/graphql'
      
})

const authLink = setContext(async (_, { headers }) => {
  const token = await nhost.auth.getAccessToken()
  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : ''
    }
  }
})

const wsLink = new GraphQLWsLink(
  createClient({
  url: 'wss://xuipbsgpgcxwmidbjijw.hasura.ap-south-1.nhost.run/v1/graphql',
    connectionParams: async () => {
      const token = await nhost.auth.getAccessToken()
      return {
        headers: {
          authorization: token ? `Bearer ${token}` : ''
        }
      }
    }
  })
)

const splitLink = split(
  ({ query }) => {
    const def = getMainDefinition(query)
    return def.kind === 'OperationDefinition' && def.operation === 'subscription'
  },
  wsLink,
  authLink.concat(httpLink)
)

export const apolloClient = new ApolloClient({
  link: splitLink,
  cache: new InMemoryCache()
})
