import { defineConfig } from '@/islandis/nest/config'
import { MMSScope } from '@/islandis/auth/scopes'
import { z } from 'zod'

const schema = z.object({
  xRoadServicePath: z.string(),
  scope: z.array(z.string()),
})

export const FriggClientConfig = defineConfig<z.infer<typeof schema>>({
  name: 'FriggApi',
  schema,
  load: (env) => ({
    xRoadServicePath: env.required(
      'XROAD_MMS_FRIGG_PATH',
      'IS-DEV/GOV/10066/MMS-Protected/frigg-form-api',
    ),
    scope: [MMSScope.frigg],
  }),
})
