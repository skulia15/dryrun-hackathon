import { Auth, AuthMiddleware, User } from '@/islandis/auth-nest-tools'
import { AidsandnutritionApi } from '@/islandis/clients/icelandic-health-insurance/rights-portal'
import { isDefined } from '@/islandis/shared/utils'
import { Injectable } from '@nestjs/common'
import {
  AidOrNutritionType,
  generateAidOrNutrition,
} from './utils/generateAidOrNutrition'
import { PaginatedAidOrNutritionResponse } from './models/aidOrNutrition.model'
import { handle404 } from '@/islandis/clients/middlewares'

@Injectable()
export class AidOrNutritionService {
  constructor(private api: AidsandnutritionApi) {}

  async getAidOrNutrition(
    user: User,
  ): Promise<PaginatedAidOrNutritionResponse | null> {
    try {
      const res = await this.api
        .withMiddleware(new AuthMiddleware(user as Auth))
        .getAidsAndNutrition()

      if (!res) {
        return null
      }
      const nutrition =
        res.nutrition
          ?.map((c) => generateAidOrNutrition(c, AidOrNutritionType.NUTRITION))
          .filter(isDefined) ?? []

      const aids =
        res.aids
          ?.map((c) => generateAidOrNutrition(c, AidOrNutritionType.AID))
          .filter(isDefined) ?? []

      return {
        data: [...aids, ...nutrition],
        totalCount: aids?.length,
        pageInfo: {
          hasNextPage: false,
        },
      }
    } catch (e) {
      return handle404(e)
    }
  }
}
