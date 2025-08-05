import { defineConfig } from '@/islandis/nest/config'
import { z } from 'zod'
import { VehiclesScope } from '@/islandis/auth/scopes'

const schema = z.object({
  xRoadServicePath: z.string(),
  fetch: z
    .object({
      timeout: z.number().int(),
    })
    .optional(),
  scope: z.array(z.string()),
})

export const VehiclesMileageClientConfig = defineConfig<z.infer<typeof schema>>(
  {
    name: 'VehiclesMileageClient',
    schema,
    load(env) {
      return {
        xRoadServicePath: env.required(
          'XROAD_VEHICLES_MILEAGE_PATH',
          'IS-DEV/GOV/10017/Samgongustofa-Protected/Vehicle-Mileagereading-V1',
        ),
        scope: [VehiclesScope.vehicle],
      }
    },
  },
)
