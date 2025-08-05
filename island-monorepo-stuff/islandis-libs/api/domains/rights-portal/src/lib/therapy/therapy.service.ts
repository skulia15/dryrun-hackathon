import { Injectable } from '@nestjs/common'
import { TherapyApi } from '@/islandis/clients/icelandic-health-insurance/rights-portal'
import { Auth, AuthMiddleware, User } from '@/islandis/auth-nest-tools'
import { handle404 } from '@/islandis/clients/middlewares'

@Injectable()
export class TherapyService {
  constructor(private api: TherapyApi) {}
  getTherapies = async (user: User) => {
    return await this.api
      .withMiddleware(new AuthMiddleware(user as Auth))
      .getTherapies()
      .catch(handle404)
  }
}
