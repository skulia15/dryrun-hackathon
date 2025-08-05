import { z } from 'zod'
import { defineConfig } from '@/islandis/nest/config'
import { StjornarradidScope } from '@/islandis/auth/scopes'

const schema = z.object({
  basePath: z.string(),
  tokenExchangeScope: z.array(z.string()),
})

export const ConsultationPortalClientConfig = defineConfig({
  name: 'ConsultationPortalApi',
  schema,
  load(env) {
    return {
      basePath: env.required(
        'CONSULTATION_PORTAL_CLIENT_BASE_PATH',
        'https://samradapi-test.devland.is',
      ),
      tokenExchangeScope: env.optionalJSON('CONSULTATION_PORTAL_SCOPE') ?? [
        StjornarradidScope.samradsgatt,
      ],
    }
  },
})
